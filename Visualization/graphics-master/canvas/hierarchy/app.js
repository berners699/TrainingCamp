const dataSource = 'https://s5.ssl.qhres2.com/static/b0695e2dd30daa64.json';

/* globals d3 */
(async function () {
  const data = await (await fetch(dataSource)).json();
  //将省份数据按照包含城市的数量，从多到少排序
  const regions = d3.hierarchy(data)
    .sum(d => 1)
    .sort((a, b) => b.value - a.value);
  
    //将数据映射为一组1600宽高范围的圆形
  const pack = d3.pack()
    .size([1600, 1600])
    .padding(3);

  const root = pack(regions);
  //通过DOM API获取canvas标签
  const canvas = document.querySelector('canvas');
  //通过getContext获取canvas 2d上下文对象
  const context = canvas.getContext('2d');
  const TAU = 2 * Math.PI; //圆周率

  function draw(ctx, node, {fillStyle = 'rgba(0, 0, 0, 0.2)', textColor = 'white'} = {}) {
    const children = node.children;
    const {x, y, r} = node;
    ctx.fillStyle = fillStyle;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);//画圆起始角为0，结束角为 2π
    ctx.fill();
    if(children) {
      for(let i = 0; i < children.length; i++) {
        draw(context, children[i]);
      }
    } else {
      const name = node.data.name;
      ctx.fillStyle = textColor;
      ctx.font = '1.5rem Arial';
      ctx.textAlign = 'center';
      ctx.fillText(name, x, y);
    }
  }

  draw(context, root);
}());