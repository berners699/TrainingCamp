import {isImgComponent} from "@/layout/Left";
import {useCanvasByContext} from "@/store/hooks";
import {defaultCommonStyle} from "@/utils/const";
import leftSideStyles from "../index.less";

const defaultStyle = {
  ...defaultCommonStyle,
};

const settings = [
    {
      value: "https://img1.baidu.com/it/u=4267376894,235711697&fm=253&fmt=auto&app=138&f=JPEG?w=818&h=500",
      style: defaultStyle,
    },
    {
      value: "https://img0.baidu.com/it/u=3359332872,4160918337&fm=253&fmt=auto?w=626&h=500",
      style: defaultStyle,
    },
    {
      value: "https://img0.baidu.com/it/u=636555192,2798116340&fm=253&fmt=auto&app=138&f=JPEG?w=570&h=356",
      style: defaultStyle,
    },
    {
      value: "https://img0.baidu.com/it/u=2300976960,1781580142&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=400",
      style: defaultStyle,
    },
];

export default function ImgSide() {
  const canvas = useCanvasByContext();
  const addCmp = (_cmp) => {
    canvas.addCmp(_cmp);
  };

  const onDragStart = (e, _cmp) => {
    e.dataTransfer.setData("drag-cmp", JSON.stringify(_cmp));
  };
  return (
    <div className={leftSideStyles.main}>
      <ul className={leftSideStyles.box}>
        {settings.map((item) => (
          <li
            key={item.value}
            className={leftSideStyles.item}
            onClick={() => addCmp({...item, type: isImgComponent})}
            onDragStart={(e) =>
              onDragStart(e, {...item, type: isImgComponent})
            }>
            <img src={item.value} alt="" />
          </li>
        ))}
      </ul>
    </div>
  );
}
