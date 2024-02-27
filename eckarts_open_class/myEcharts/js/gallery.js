(function () {
  // 立体圆环饼图
  let selectedIndex = "";
  let hoveredIndex = "";
  option = getPie3D(
    [
      {
        name: "1年以内",
        value: 160,
        itemStyle: {
          color: "#00B3FF",
        },
      },
      {
        name: "1-5年",
        value: 144,
        itemStyle: {
          color: "#FFC633",
        },
      },
      {
        name: "5-10年",
        value: 132,
        itemStyle: {
          color: "#A5D4FF",
        },
      },
      {
        name: "10年以上",
        value: 132,
        itemStyle: {
          color: "#13FFF1",
        },
      },
    ],
    0
  );
  // 生成扇形的曲面参数方程
  function getParametricEquation(
    startRatio,
    endRatio,
    isSelected,
    isHovered,
    k,
    h
  ) {
    // 计算
    const midRatio = (startRatio + endRatio) / 2;

    const startRadian = startRatio * Math.PI * 2;
    const endRadian = endRatio * Math.PI * 2;
    const midRadian = midRatio * Math.PI * 2;

    // 如果只有一个扇形，则不实现选中效果。
    if (startRatio === 0 && endRatio === 1) {
      // eslint-disable-next-line no-param-reassign
      isSelected = false;
    }

    // 通过扇形内径/外径的值，换算出辅助参数 k（默认值 1/3）
    // eslint-disable-next-line no-param-reassign
    k = typeof k !== "undefined" ? k : 1 / 3;

    // 计算选中效果分别在 x 轴、y 轴方向上的位移（未选中，则位移均为 0）
    const offsetX = isSelected ? Math.cos(midRadian) * 0.1 : 0;
    const offsetY = isSelected ? Math.sin(midRadian) * 0.1 : 0;

    // 计算高亮效果的放大比例（未高亮，则比例为 1）
    const hoverRate = isHovered ? 1.05 : 1;

    // 返回曲面参数方程
    return {
      u: {
        min: -Math.PI,
        max: Math.PI * 3,
        step: Math.PI / 32,
      },

      v: {
        min: 0,
        max: Math.PI * 2,
        step: Math.PI / 20,
      },

      x(u, v) {
        if (u < startRadian) {
          return (
            offsetX + Math.cos(startRadian) * (1 + Math.cos(v) * k) * hoverRate
          );
        }
        if (u > endRadian) {
          return (
            offsetX + Math.cos(endRadian) * (1 + Math.cos(v) * k) * hoverRate
          );
        }
        return offsetX + Math.cos(u) * (1 + Math.cos(v) * k) * hoverRate;
      },

      y(u, v) {
        if (u < startRadian) {
          return (
            offsetY + Math.sin(startRadian) * (1 + Math.cos(v) * k) * hoverRate
          );
        }
        if (u > endRadian) {
          return (
            offsetY + Math.sin(endRadian) * (1 + Math.cos(v) * k) * hoverRate
          );
        }
        return offsetY + Math.sin(u) * (1 + Math.cos(v) * k) * hoverRate;
      },

      z(u, v) {
        if (u < -Math.PI * 0.5) {
          return Math.sin(u);
        }
        if (u > Math.PI * 2.5) {
          return Math.sin(u) * h * 0.1;
        }
        // 当前图形的高度是Z根据h（每个value的值决定的）
        return Math.sin(v) > 0 ? 1 * h * 0.1 : -1;
      },
    };
  }
  // 生成模拟 3D 饼图的配置项
  function getPie3D(pieData, internalDiameterRatio) {
    const series = [];
    // 总和
    let sumValue = 0;
    let startValue = 0;
    let endValue = 0;
    const legendData = [];
    const k =
      typeof internalDiameterRatio !== "undefined"
        ? (1 - internalDiameterRatio) / (1 + internalDiameterRatio)
        : 1 / 3;

    // 为每一个饼图数据，生成一个 series-surface 配置
    for (let i = 0; i < pieData.length; i += 1) {
      sumValue += pieData[i].value;

      const seriesItem = {
        name:
          typeof pieData[i].name === "undefined"
            ? `series${i}`
            : pieData[i].name,
        type: "surface",
        parametric: true,
        wireframe: {
          show: false,
        },
        pieData: pieData[i],
        pieStatus: {
          selected: false,
          hovered: false,
          k,
        },
      };

      if (typeof pieData[i].itemStyle !== "undefined") {
        const { itemStyle } = pieData[i];

        // eslint-disable-next-line no-unused-expressions
        typeof pieData[i].itemStyle.color !== "undefined"
          ? (itemStyle.color = pieData[i].itemStyle.color)
          : null;
        // eslint-disable-next-line no-unused-expressions
        typeof pieData[i].itemStyle.opacity !== "undefined"
          ? (itemStyle.opacity = pieData[i].itemStyle.opacity)
          : null;

        seriesItem.itemStyle = itemStyle;
      }
      series.push(seriesItem);
    }
    // 使用上一次遍历时，计算出的数据和 sumValue，调用 getParametricEquation 函数，
    // 向每个 series-surface 传入不同的参数方程 series-surface.parametricEquation，也就是实现每一个扇形。
    console.log(series);
    for (let i = 0; i < series.length; i += 1) {
      endValue = startValue + series[i].pieData.value;

      series[i].pieData.startRatio = startValue / sumValue;
      series[i].pieData.endRatio = endValue / sumValue;
      series[i].parametricEquation = getParametricEquation(
        series[i].pieData.startRatio,
        series[i].pieData.endRatio,
        false,
        false,
        k,
        // 我这里做了一个处理，使除了第一个之外的值都是10
        series[i].pieData.value === series[0].pieData.value ? 35 : 10
      );

      startValue = endValue;

      legendData.push(series[i].name);
    }

    // 准备待返回的配置项，把准备好的 legendData、series 传入。
    const option = {
      // animation: false,
      tooltip: {
        formatter: (params) => {
          if (params.seriesName !== "mouseoutSeries") {
            return `${
              params.seriesName
            }<br/><span style="display:inline-block;margin-right:5px;border-radius:10px;width:10px;height:10px;background-color:${
              params.color
            };"></span>${option.series[params.seriesIndex].pieData.value}`;
          }
          return "";
        },
      },
      xAxis3D: {
        min: -1,
        max: 1,
      },
      yAxis3D: {
        min: -1,
        max: 1,
      },
      zAxis3D: {
        min: -1,
        max: 1,
      },
      grid3D: {
        show: false,
        boxHeight: 5,
        top: "-0%",
        viewControl: {
          // 3d效果可以放大、旋转等，请自己去查看官方配置
          alpha: 35,
          beta: 30,
          rotateSensitivity: 1,
          zoomSensitivity: 0,
          panSensitivity: 0,
          autoRotate: true,
          distance: 250,
        },
        // 后处理特效可以为画面添加高光、景深、环境光遮蔽（SSAO）、调色等效果。可以让整个画面更富有质感。
        postEffect: {
          // 配置这项会出现锯齿，请自己去查看官方配置有办法解决
          enable: false,
          bloom: {
            enable: true,
            bloomIntensity: 0.1,
          },
          SSAO: {
            enable: true,
            quality: "medium",
            radius: 2,
          },
          // temporalSuperSampling: {
          //   enable: true,
          // },
        },
      },
      series,
    };
    return option;
  }
  //  修正取消高亮失败的 bug
  // 监听 mouseover，近似实现高亮（放大）效果
  myChart.on("mouseover", function (params) {
    // 准备重新渲染扇形所需的参数
    let isSelected;
    let isHovered;
    let startRatio;
    let endRatio;
    let k;
    let i;

    // 如果触发 mouseover 的扇形当前已高亮，则不做操作
    if (hoveredIndex === params.seriesIndex) {
      return;

      // 否则进行高亮及必要的取消高亮操作
    } else {
      // 如果当前有高亮的扇形，取消其高亮状态（对 option 更新）
      if (hoveredIndex !== "") {
        // 从 option.series 中读取重新渲染扇形所需的参数，将是否高亮设置为 false。
        isSelected = option.series[hoveredIndex].pieStatus.selected;
        isHovered = false;
        startRatio = option.series[hoveredIndex].pieData.startRatio;
        endRatio = option.series[hoveredIndex].pieData.endRatio;
        k = option.series[hoveredIndex].pieStatus.k;
        i =
          option.series[hoveredIndex].pieData.value ===
          option.series[0].pieData.value
            ? 35
            : 10;
        // 对当前点击的扇形，执行取消高亮操作（对 option 更新）
        option.series[hoveredIndex].parametricEquation = getParametricEquation(
          startRatio,
          endRatio,
          isSelected,
          isHovered,
          k,
          i
        );
        option.series[hoveredIndex].pieStatus.hovered = isHovered;

        // 将此前记录的上次选中的扇形对应的系列号 seriesIndex 清空
        hoveredIndex = "";
      }

      // 如果触发 mouseover 的扇形不是透明圆环，将其高亮（对 option 更新）
      if (params.seriesName !== "mouseoutSeries") {
        // 从 option.series 中读取重新渲染扇形所需的参数，将是否高亮设置为 true。
        isSelected = option.series[params.seriesIndex].pieStatus.selected;
        isHovered = true;
        startRatio = option.series[params.seriesIndex].pieData.startRatio;
        endRatio = option.series[params.seriesIndex].pieData.endRatio;
        k = option.series[params.seriesIndex].pieStatus.k;

        // 对当前点击的扇形，执行高亮操作（对 option 更新）
        option.series[params.seriesIndex].parametricEquation =
          getParametricEquation(
            startRatio,
            endRatio,
            isSelected,
            isHovered,
            k,
            option.series[params.seriesIndex].pieData.value + 5
          );
        option.series[params.seriesIndex].pieStatus.hovered = isHovered;

        // 记录上次高亮的扇形对应的系列号 seriesIndex
        hoveredIndex = params.seriesIndex;
      }

      // 使用更新后的 option，渲染图表
      myChart.setOption(option);
    }
  });

  // 修正取消高亮失败的 bug
  myChart.on("globalout", function () {
    if (hoveredIndex !== "") {
      // 从 option.series 中读取重新渲染扇形所需的参数，将是否高亮设置为 true。
      isSelected = option.series[hoveredIndex].pieStatus.selected;
      isHovered = false;
      k = option.series[hoveredIndex].pieStatus.k;
      startRatio = option.series[hoveredIndex].pieData.startRatio;
      endRatio = option.series[hoveredIndex].pieData.endRatio;
      // 对当前点击的扇形，执行取消高亮操作（对 option 更新）
      i =
        option.series[hoveredIndex].pieData.value ===
        option.series[0].pieData.value
          ? 35
          : 10;
      option.series[hoveredIndex].parametricEquation = getParametricEquation(
        startRatio,
        endRatio,
        isSelected,
        isHovered,
        k,
        i
      );
      option.series[hoveredIndex].pieStatus.hovered = isHovered;

      // 将此前记录的上次选中的扇形对应的系列号 seriesIndex 清空
      hoveredIndex = "";
    }

    // 使用更新后的 option，渲染图表
    myChart.setOption(option);
  });
})();

(function () {
  //3D饼图
  // 生成扇形的曲面参数方程，用于 series-surface.parametricEquation
  function getParametricEquation(
    startRatio,
    endRatio,
    isSelected,
    isHovered,
    k,
    h
  ) {
    // 计算
    const midRatio = (startRatio + endRatio) / 2;
    const startRadian = startRatio * Math.PI * 2;
    const endRadian = endRatio * Math.PI * 2;
    const midRadian = midRatio * Math.PI * 2;
    // 如果只有一个扇形，则不实现选中效果。
    if (startRatio === 0 && endRatio === 1) {
      isSelected = false;
    }
    // 通过扇形内径/外径的值，换算出辅助参数 k（默认值 1/3）
    k = 1;
    // 计算选中效果分别在 x 轴、y 轴方向上的位移（未选中，则位移均为 0）
    const offsetX = isSelected ? Math.cos(midRadian) * 0.1 : 0;
    const offsetY = isSelected ? Math.sin(midRadian) * 0.1 : 0;
    // 计算高亮效果的放大比例（未高亮，则比例为 1）
    const hoverRate = isHovered ? 1.05 : 1;
    // 返回曲面参数方程
    return {
      u: {
        min: -Math.PI,
        max: Math.PI * 3,
        step: Math.PI / 32,
      },
      v: {
        min: 0,
        max: Math.PI * 2,
        step: Math.PI / 20,
      },
      x: function (u, v) {
        if (u < startRadian) {
          return (
            offsetX + Math.cos(startRadian) * (1 + Math.cos(v) * k) * hoverRate
          );
        }
        if (u > endRadian) {
          return (
            offsetX + Math.cos(endRadian) * (1 + Math.cos(v) * k) * hoverRate
          );
        }
        return offsetX + Math.cos(u) * (1 + Math.cos(v) * k) * hoverRate;
      },
      y: function (u, v) {
        if (u < startRadian) {
          return (
            offsetY + Math.sin(startRadian) * (1 + Math.cos(v) * k) * hoverRate
          );
        }
        if (u > endRadian) {
          return (
            offsetY + Math.sin(endRadian) * (1 + Math.cos(v) * k) * hoverRate
          );
        }
        return offsetY + Math.sin(u) * (1 + Math.cos(v) * k) * hoverRate;
      },
      z: function (u, v) {
        if (u < -Math.PI * 0.5) {
          return Math.sin(u);
        }
        if (u > Math.PI * 2.5) {
          return Math.sin(u) * h * 0.1;
        }
        return Math.sin(v) > 0 ? 1 * h * 0.1 : -1;
      },
    };
  }

  /**
   * 绘制3d图
   * @param pieData 总数据
   * @param internalDiameterRatio:透明的空心占比
   * @param distance 视角到主体的距离
   * @param alpha 旋转角度
   * @param pieHeight 立体的高度
   * @param opacity 饼或者环的透明度
   */
  function getPie3D(
    pieData,
    internalDiameterRatio,
    distance,
    alpha,
    pieHeight,
    opacity = 1
  ) {
    const series = [];
    let sumValue = 0;
    let startValue = 0;
    let endValue = 0;
    const legendData = [];
    const k =
      typeof internalDiameterRatio !== "undefined"
        ? (1 - internalDiameterRatio) / (1 + internalDiameterRatio)
        : 1 / 3;
    // 为每一个饼图数据，生成一个 series-surface 配置
    for (let i = 0; i < pieData.length; i += 1) {
      sumValue += pieData[i].value;
      const seriesItem = {
        name:
          typeof pieData[i].name === "undefined"
            ? `series${i}`
            : pieData[i].name,
        type: "surface",
        parametric: true,
        wireframe: {
          show: false,
        },
        pieData: pieData[i],
        pieStatus: {
          selected: false,
          hovered: false,
          k: k,
        },
      };
      if (typeof pieData[i].itemStyle !== "undefined") {
        const itemStyle = {};
        if (typeof pieData[i].itemStyle.color !== "undefined") {
          itemStyle.color = pieData[i].itemStyle.color;
        }
        if (typeof pieData[i].itemStyle.opacity !== "undefined") {
          itemStyle.opacity = pieData[i].itemStyle.opacity;
        }
        seriesItem.itemStyle = itemStyle;
      }
      series.push(seriesItem);
    }
    // 使用上一次遍历时，计算出的数据和 sumValue，调用 getParametricEquation 函数，
    // 向每个 series-surface 传入不同的参数方程 series-surface.parametricEquation，也就是实现每一个扇形。
    for (let i = 0; i < series.length; i += 1) {
      endValue = startValue + series[i].pieData.value;
      series[i].pieData.startRatio = startValue / sumValue;
      series[i].pieData.endRatio = endValue / sumValue;
      console.log(
        series[i].pieData.startRatio,
        series[i].pieData.endRatio,
        false,
        false,
        k,
        series[i].pieData.value
      );
      series[i].parametricEquation = getParametricEquation(
        series[i].pieData.startRatio,
        series[i].pieData.endRatio,
        false,
        false,
        k,
        series[i].pieData.value
      );
      startValue = endValue;
      legendData.push(series[i].name);
    }
    return series;
  }

  const optionsData = [
    {
      name: "aa",
      value: 11,
      itemStyle: {
        color: "#41adf8",
        // opacity: 1,
      },
    },
    {
      name: "cc",
      value: 33,
      itemStyle: {
        color: "#ffa100",
        // opacity: 1,
      },
    },
    {
      name: "bb",
      value: 22,
      itemStyle: {
        color: "#2acf81",
        // opacity: 1,
      },
    },
  ];

  const series = getPie3D(optionsData, 0.8, 240, 28, 26, 0.5);

  series.push({
    name: "pie2d",
    type: "pie",
    label: {
      opacity: 1,
      fontSize: 13,
      lineHeight: 20,
    },
    labelLine: {
      length: 30,
      length2: 30,
    },
    startAngle: -30, //起始角度，支持范围[0, 360]。
    clockwise: false, //饼图的扇区是否是顺时针排布。上述这两项配置主要是为了对齐3d的样式
    radius: ["20%", "50%"],
    center: ["50%", "50%"],
    data: optionsData,
    itemStyle: {
      opacity: 0,
    },
  });

  option = {
    legend: {
      tooltip: {
        show: true,
      },
      data: ["aa", "bb", "cc"],
      bottom: "10%",
      textStyle: {
        color: "#fff",
        fontSize: 12,
      },
    },
    tooltip: {
      formatter: (params) => {
        if (
          params.seriesName !== "mouseoutSeries" &&
          params.seriesName !== "pie2d"
        ) {
          let bfb = (
            (option.series[params.seriesIndex].pieData.endRatio -
              option.series[params.seriesIndex].pieData.startRatio) *
            100
          ).toFixed(2);
          return (
            `${params.seriesName}<br/>` +
            `<span style="display:inline-block;margin-right:5px;border-radius:10px;width:10px;height:10px;background-color:${params.color};"></span>` +
            `${bfb}%`
          );
        }
      },
    },
    title: {
      text: "3D 饼图",
      x: "center",
      top: "20",
      textStyle: {
        color: "#fff",
        fontSize: 22,
      },
    },
    backgroundColor: "#333",
    labelLine: {
      show: true,
      lineStyle: {
        color: "#7BC0CB",
      },
    },
    label: {
      show: true,
      position: "outside",
      formatter: "{b} \n{c} {d}%",
    },
    xAxis3D: {
      min: -1,
      max: 1,
    },
    yAxis3D: {
      min: -1,
      max: 1,
    },
    zAxis3D: {
      min: -1,
      max: 1,
    },
    grid3D: {
      show: false,
      boxHeight: 30, // 三维笛卡尔坐标系在三维场景中的高度
      viewControl: {
        alpha: 40,
        beta: 40,
        distance: 500, //调整视角到主体的距离，类似调整zoom
        rotateSensitivity: 0, // 设置为0无法旋转
        zoomSensitivity: 0, // 设置为0无法缩放
        panSensitivity: 0, // 设置为0无法平移
        autoRotate: false, // 自动旋转
      },
    },
    series: series,
  };
})();

(function () {
  // 立体柱状图，Mock数据
  const mockData = {
    xdata: [...new Array(33)].map((item, i) => `南城街道${i + 1}`),
    result: [
      {
        name: "已开通",
        data: [...new Array(33)].map(
          (item, i) => +(Math.random(0, 10) * 1000).toFixed(0)
        ),
      },
      {
        name: "未开通",
        data: [...new Array(33)].map(
          (item, i) => +(Math.random(0, 0.5) * 1000).toFixed(0)
        ),
      },
    ],
  };

  const color = [
    [
      { offset: 0, color: "rgba(239, 255, 55, .85)" },
      { offset: 0.5, color: "rgba(239, 255, 55, .85)" },
      { offset: 0.5, color: "rgba(213, 231, 0, .9)" },
      { offset: 1, color: "rgba(213, 231, 0, .9)" },
    ],
    [
      { offset: 0, color: "rgba(50, 255, 238, .85)" },
      { offset: 0.5, color: "rgba(50, 255, 238, .85)" },
      { offset: 0.5, color: "rgba(0, 216, 198, .9)" },
      { offset: 1, color: "rgba(0, 216, 198, .9)" },
    ],
  ];
  const color2 = ["#efff37", "#32ffee"];

  // tooltip
  const tooltip = {
    trigger: "axis",
    textStyle: { fontSize: "100%" },
    formatter: (params) => {
      let rander = params
        .map((item) => `<div>${item.seriesName}: ${item.value}</div>`)
        .join("");
      return rander;
    },
  };

  const legend = {
    data: ["已开通", "未开通"],
    textStyle: { fontSize: 12, color: "#fff" },
    itemWidth: 24,
    itemHeight: 15,
    itemGap: 15,
    top: "2%",
    right: "2%",
    selectedMode: false,
  };
  const grid = { top: "15%", left: "12%", right: "2%", bottom: "25%" };
  // xAxis
  const xAxis = {
    axisTick: { show: true },
    axisLine: { lineStyle: { color: "rgba(255,255,255, .2)" } },
    axisLabel: {
      rotate: 60,
      textStyle: { fontSize: 12, color: "#fff" },
    },
    data: mockData.xdata,
  };

  // yAxis
  const yAxis = [
    {
      axisTick: { show: false },
      axisLine: { show: false },
      splitLine: { lineStyle: { color: "rgba(255,255,255, .05)" } },
      axisLabel: { textStyle: { fontSize: 14, color: "#fff" } },
    },
    {
      show: false,
      splitLine: { show: false },
      axisLine: { show: false },
      axisTick: { show: false },
    },
  ];
  const diamondData = mockData.result.reduce((pre, cur, index) => {
    pre[index] = cur.data.map(
      (el, id) => el + (pre[index - 1] ? pre[index - 1][id] : 0)
    );
    return pre;
  }, []);

  let series = mockData.result.reduce((p, c, i, array) => {
    p.push(
      {
        z: i + 1,
        stack: "总量",
        type: "bar",
        name: c.name,
        barGap: "-100%",
        barWidth: 24,
        data: c.data,
        itemStyle: {
          color: {
            type: "linear",
            x: 0,
            x2: 1,
            y: 0,
            y2: 0,
            colorStops: color[i],
          },
        },
      },
      {
        z: i + 10,
        type: "pictorialBar",
        symbolPosition: "end",
        symbol: "diamond",
        symbolOffset: [0, "-50%"],
        symbolSize: [24, 10],
        data: diamondData[i],
        itemStyle: { color: color2[i] },
        tooltip: { show: false },
      }
    );

    // 是否最后一个了？
    if (p.length === array.length * 2) {
      p.push({
        z: array.length * 2,
        type: "pictorialBar",
        symbolPosition: "start",
        data: mockData.result[0].data,
        symbol: "diamond",
        symbolOffset: ["0%", "50%"],
        symbolSize: [24, 10],
        itemStyle: {
          color: {
            type: "linear",
            x: 0,
            x2: 1,
            y: 0,
            y2: 0,
            colorStops: color[0],
          },
        },
        tooltip: { show: false },
      });
      return p;
    }

    return p;
  }, []);

  const dataZoom = [
    {
      show: false,
      type: "slider",
      startValue: 0,
      endValue: 7,
      moveOnMouseWheel: true,
      moveOnMouseMove: true,
      zoomOnMouseWheel: false,
    },
  ];

  option = {
    tooltip,
    legend,
    xAxis,
    yAxis,
    series,
    grid,
    dataZoom,
    backgroundColor: "rgba(0, 0, 0, .8)",
  };

  // 定时器
  let timer = null;
  // 轮询
  function poll(startValue = 0, endValue = 7) {
    timer = setInterval(() => {
      // 如果是最后一个？
      if (endValue >= 33) {
        // 还原
        myChart.dispatchAction({
          type: "dataZoom",
          startValue: (startValue = 0),
          endValue: (endValue = 7),
        });
      } else {
        // 轮播
        myChart.dispatchAction({
          type: "dataZoom",
          startValue: (startValue += 7),
          endValue: (endValue += 7),
        });
      }
    }, 3 * 1000);
  }

  // 加入移入移出事件
  myChart.on("mouseover", function () {
    clearInterval(timer);
  });

  myChart.on("mouseout", function () {
    const { startValue, endValue } = myChart.getModel().option.dataZoom[0];
    poll(startValue, endValue);
  });

  // 启动轮询
  poll(0, 7);
})();
(function () {
  // 立体柱状图
  let {
    yUnit,
    legend,
    yName,
    sData,
    yData,
    barWidth,
    colorStr,
    colorList,
    total,
    nolegend,
  } = {
    barWidth: 10,
    total: 100,
    yData: ["农", "林", "牧", "渔", "再生", "水"],
    sData: [26.56, 61.43, 34.21, 19.26, 72.59, 54.31],
    legend: {
      show: true,
      icon: "roundRect",
    },
    colorStr: "#333333",
    colorList: [
      [
        { offset: 0, color: "#38E3FF" },
        { offset: 0.5, color: "#4DACFF" },
        { offset: 0.5, color: "#3398BC" },
        { offset: 1, color: "#38E3FF" },
      ],
      [
        { offset: 0, color: "#41A1FA" },
        { offset: 0.5, color: "#1270C6" },
        { offset: 0.5, color: "#3A9DF8" },
        { offset: 1, color: "#41A1FA" },
      ],
      [
        { offset: 0, color: "#FAC87D" },
        { offset: 0.5, color: "#DA8D1C" },
        { offset: 0.5, color: "#F4B960" },
        { offset: 1, color: "#FAC87D" },
      ],
      [
        { offset: 0, color: "#3AF26D" },
        { offset: 0.5, color: "#15B442" },
        { offset: 0.5, color: "#23DE57" },
        { offset: 1, color: "#3AF26D" },
      ],
      [
        { offset: 0, color: "#756BF3" },
        { offset: 0.5, color: "#4B41D1" },
        { offset: 0.5, color: "#6358F0" },
        { offset: 1, color: "#756BF3" },
      ],
      [
        { offset: 0, color: "#23E6A3" },
        { offset: 0.5, color: "#02A16B" },
        { offset: 0.5, color: "#14D090" },
        { offset: 1, color: "#23E6A3" },
      ],
    ],
    checkData: [true, true, true, true, true, true],
    yName: "",
    yUnit: "%",
  };

  let s2Data = [];
  for (let i = 0; i < sData.length; i++) {
    s2Data.push(total);
  }
  // 绘制左侧面
  const CubeRight = echarts.graphic.extendShape({
    shape: {
      x: 0,
      y: 0,
    },
    buildPath: function (ctx, shape) {
      // c0 右上
      // c1 左上
      // c2 左下
      // c3 右下
      // 会canvas的应该都能看得懂，shape是从custom传入的
      const xAxisPoint = shape.xAxisPoint;
      const c0 = [shape.x, shape.y - 2];
      const c1 = [shape.x - barWidth, shape.y - 10];
      const c2 = [xAxisPoint[0] - barWidth, xAxisPoint[1] - 5];
      const c3 = [xAxisPoint[0], xAxisPoint[1] + 5];
      // ctx.graphics.beginGradientFill(GradientType.RADIAL,[0x00ff00,0xffdd00],[1,1],[0,225]);
      ctx
        .moveTo(c0[0], c0[1])
        .lineTo(c1[0], c1[1])
        .lineTo(c2[0], c2[1])
        .lineTo(c3[0], c3[1])
        .closePath();
    },
  });
  // 绘制右侧面
  const CubeLeft = echarts.graphic.extendShape({
    // c1 左上
    // c2 左下
    // c3 右下
    // c4 右上
    shape: {
      x: 0,
      y: 0,
    },
    buildPath: function (ctx, shape) {
      const xAxisPoint = shape.xAxisPoint;
      const c1 = [shape.x, shape.y - 2];
      const c2 = [xAxisPoint[0], xAxisPoint[1] + 5];
      const c3 = [xAxisPoint[0] + barWidth, xAxisPoint[1] - 5];
      const c4 = [shape.x + barWidth, shape.y - 10];
      // ctx.graphics.beginGradientFill(GradientType.RADIAL,[0x00ff00,0xffdd00],[1,1],[0,225]);
      ctx
        .moveTo(c1[0], c1[1])
        .lineTo(c2[0], c2[1])
        .lineTo(c3[0], c3[1])
        .lineTo(c4[0], c4[1])
        .closePath();
    },
  });
  // 绘制顶面
  const CubeTop = echarts.graphic.extendShape({
    // c1 近角
    // c2 右角
    // c3 远角
    // c4 左角
    shape: {
      x: 0,
      y: 0,
    },
    buildPath: function (ctx, shape) {
      const c1 = [shape.x, shape.y - 2];
      const c2 = [shape.x + barWidth, shape.y - 10];
      const c3 = [shape.x, shape.y - 17];
      const c4 = [shape.x - barWidth, shape.y - 10];
      // ctx.graphics.beginGradientFill(GradientType.RADIAL,[0x00ff00,0xffdd00],[1,1],[0,225]);
      ctx
        .moveTo(c1[0], c1[1])
        .lineTo(c2[0], c2[1])
        .lineTo(c3[0], c3[1])
        .lineTo(c4[0], c4[1])
        .closePath();
    },
  });

  // 注册三个面图形;
  echarts.graphic.registerShape("CubeLeft", CubeLeft);
  echarts.graphic.registerShape("CubeRight", CubeRight);
  echarts.graphic.registerShape("CubeTop", CubeTop);

  const colors = colorList.map((item) => {
    return { type: "linear", x: 0, x2: 1, y: 0, y2: 0, colorStops: item };
  });

  let fontWidth = 48;
  if (this.screenWidth < 1500) {
    fontWidth = 24;
  } else if (this.screenWidth < 1730) {
    fontWidth = 36;
  } else {
    fontWidth = 48;
  }
  if (sData.length > 6 && fontWidth == 48) {
    fontWidth = 30;
  }

  option = {
    //你的代码

    grid: {
      left: 10,
      right: nolegend ? 5 : 30,
      top: nolegend ? 20 : 10,
      bottom: nolegend ? "0" : "20%",
      containLabel: true,
    },
    legend: {
      show: !nolegend,
      type: "plain",
      data: yData,
      bottom: "0",
      left: "center",
      icon: "roundRect",
      width: "60%", // 图例组件的宽度
      // height: "50", // 图例组件的高度
      itemWidth: 15,
      itemHeight: 15, // 设置高度
      itemGap: 10, // 图例每项之间的间隔。
      // inactiveColor: "#ccc", // 图例关闭时的颜色。
      textStyle: {
        color: "#333333", // 文字的颜色。
        margin: [0, 10, 0, 0],
      },
    },
    tooltip: {
      show: true,
      trigger: "axis",
      formatter: function (params, ticket, callback) {
        let param = params.find((item) => item.name == item.seriesName);
        if (!param) return "";
        // let tool = `${param.name}<br/>${param.marker}${param.seriesName}：${param.value}`;
        let tool = `${param.marker}${param.name}：${param.value}`;
        return tool;
      },
    },
    // color: colorList.map(item => item[3].color),
    xAxis: {
      type: "category",
      axisLabel: {
        interval: 0,
        showMinLabel: true,
        showMaxLabel: true,
        color: colorStr,
        padding: 0,
        width: fontWidth,
        overflow: "break",
      },
      axisTick: {
        show: false,
      },
      axisLine: {
        show: true,
      },
      data: yData,
    },
    yAxis: {
      type: "value",
      show: false,
      splitNumber: 4,
      name: yName,
      axisLine: {
        show: false,
        lineStyle: {
          color: "rgba(255,255,255,0.2)",
        },
      },
      splitLine: {
        show: false,
        lineStyle: {
          color: "rgba(255,255,255,0.2)",
        },
      },
      axisLabel: {
        color: "#CEF4FF",
        textStyle: {
          fontSize: 15,
        },
      },
    },
    series: [
      {
        type: "custom",
        renderItem: function (params, api) {
          const location = api.coord([api.value(0), api.value(1)]);
          return {
            type: "group",
            children: [
              {
                type: "CubeLeft",
                shape: {
                  api,
                  x: location[0],
                  y: location[1],
                  xAxisPoint: api.coord([api.value(0), 0]),
                },
                style: {
                  fill: "rgba(221,221,221,0.2)",
                },
              },
              {
                type: "CubeRight",
                shape: {
                  api,
                  x: location[0],
                  y: location[1],
                  xAxisPoint: api.coord([api.value(0), 0]),
                },
                style: {
                  fill: "rgba(221,221,221,0.3)",
                },
              },
              {
                type: "CubeTop",
                shape: {
                  api,
                  x: location[0],
                  y: location[1],
                  xAxisPoint: api.coord([api.value(0), 0]),
                },
                style: {
                  fill: "rgba(221,221,221,0.4)",
                },
              },
            ],
          };
        },
        data: s2Data,
      },
      // {
      //     type: 'bar',
      //     barWidth: barWidth * 2,
      //     label: {
      //         normal: {
      //             show: true,
      //             position: 'top',
      //             fontSize: 12,
      //             color: '#24DCF7',
      //             offset: [2, -5],
      //             formatter: function (params) {
      //                 return `${params.value}%`;
      //             }
      //         }
      //     },
      //     itemStyle: {
      //         normal: {
      //             color: function (params) {
      //                 return colors[params.dataIndex % sData.length];
      //             },
      //         },
      //     },
      //     data: sData,
      // },
      // {
      //     z: 2,
      //     type: 'pictorialBar',
      //     data: sData,
      //     symbol: 'diamond',
      //     symbolOffset: [0, '50%'],
      //     symbolSize: [barWidth * 2, barWidth * 1.2],
      //     itemStyle: {
      //         normal: {
      //             color: function (params) {
      //                 return colors[params.dataIndex % sData.length];
      //             },
      //         },
      //     },
      // },
      // {
      //     z: 3,
      //     type: 'pictorialBar',
      //     symbolPosition: 'end',
      //     data: sData,
      //     symbol: 'diamond',
      //     symbolOffset: [0, '-50%'],
      //     symbolSize: [barWidth * 2, barWidth * 1.2],
      //     itemStyle: {
      //         normal: {
      //             borderWidth: 0,
      //             color: function (params) {
      //                 return colors[params.dataIndex % sData.length].colorStops[0].color;
      //             },
      //         },
      //     },
      // },
    ],
  };

  if (sData) {
    if (sData.length > 3) {
      option.legend = [];
    }
    sData.forEach((item, idx) => {
      let sData1 = sData.map((item) => "");
      sData1[idx] = item;
      var x = (idx % 3) * 30 + 15;
      var floor = Math.floor((sData.length - idx) / 3);
      var y = (idx % 3 == 0 ? floor - 1 : floor) * 7 + 8;
      var legend = {
        orient: "horizontal",
        x: x + "%",
        y: 100 - y + "%",
        align: "left",
        data: [yData[idx]],
        icon: "roundRect",
        itemWidth: 15,
        itemHeight: 15, // 设置高度
        textStyle: {
          color: "#333333",
          fontSize: 12,
        },
      };
      var colorlineL = new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        colorList[idx][0],
        colorList[idx][1],
      ]);
      var colorlineR = new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        colorList[idx][2],
        colorList[idx][3],
      ]);
      var series = {
        type: "custom",
        color: colorList[idx][3].color,
        name: yData[idx],
        renderItem: function (params, api) {
          const location = api.coord([api.value(0), api.value(1)]);
          return {
            type: "group",
            children: [
              {
                type: "CubeLeft",
                shape: {
                  api,
                  x: location[0],
                  y: location[1],
                  xAxisPoint: api.coord([api.value(0), 0]),
                },
                style: {
                  fill: colorlineL,
                },
              },
              {
                type: "CubeRight",
                shape: {
                  api,
                  x: location[0],
                  y: location[1],
                  xAxisPoint: api.coord([api.value(0), 0]),
                },
                style: {
                  fill: colorlineR,
                },
              },
              {
                type: "CubeTop",
                shape: {
                  api,
                  x: location[0],
                  y: location[1],
                  xAxisPoint: api.coord([api.value(0), 0]),
                },
                style: {
                  fill: colorList[idx][3].color,
                },
              },
            ],
          };
        },
        // data: sData.map(data => item == data ? data : ""),
        data: sData1,
      };
      option.series.push(series);
      // option.series.push([...series]);
      if (sData.length > 3) {
        option.legend.push(legend);
      }
    });
  }

  option.legend = nolegend ? { show: false } : option.legend;
})();
(function () {
  // 3D 柱状图
  const CubeLeft = echarts.graphic.extendShape({
    shape: {
      x: 0,
      y: 0,
    },
    buildPath: function (ctx, shape) {
      const xAxisPoint = shape.xAxisPoint;
      const scale = shape.barWidth / 2;
      const deep = shape.barWidth / 4;
      const c0 = [shape.x, shape.y];
      const c1 = [shape.x - scale, shape.y - deep];
      const c2 = [xAxisPoint[0] - scale, xAxisPoint[1] - deep];
      const c3 = [xAxisPoint[0], xAxisPoint[1]];
      ctx
        .moveTo(c0[0], c0[1])
        .lineTo(c1[0], c1[1])
        .lineTo(c2[0], c2[1])
        .lineTo(c3[0], c3[1])
        .closePath();
    },
  });
  const CubeRight = echarts.graphic.extendShape({
    shape: {
      x: 0,
      y: 0,
    },
    buildPath: function (ctx, shape) {
      const xAxisPoint = shape.xAxisPoint;
      const scale = shape.barWidth / 2;
      const deep = shape.barWidth / 4;
      const c1 = [shape.x, shape.y];
      const c2 = [xAxisPoint[0], xAxisPoint[1]];
      const c3 = [xAxisPoint[0] + scale, xAxisPoint[1] - deep];
      const c4 = [shape.x + scale, shape.y - deep];
      ctx
        .moveTo(c1[0], c1[1])
        .lineTo(c2[0], c2[1])
        .lineTo(c3[0], c3[1])
        .lineTo(c4[0], c4[1])
        .closePath();
    },
  });
  const CubeTop = echarts.graphic.extendShape({
    shape: {
      x: 0,
      y: 0,
    },
    buildPath: function (ctx, shape) {
      const scale = shape.barWidth / 2;
      const deep = shape.barWidth / 4;
      const c1 = [shape.x, shape.y];
      const c2 = [shape.x + scale, shape.y - deep];
      const c3 = [shape.x, shape.y - scale];
      const c4 = [shape.x - scale, shape.y - deep];
      ctx
        .moveTo(c1[0], c1[1])
        .lineTo(c2[0], c2[1])
        .lineTo(c3[0], c3[1])
        .lineTo(c4[0], c4[1])
        .closePath();
    },
  });
  echarts.graphic.registerShape("CubeLeft", CubeLeft);
  echarts.graphic.registerShape("CubeRight", CubeRight);
  echarts.graphic.registerShape("CubeTop", CubeTop);
  const xData = [2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013];
  const seriesData = [7627, 7083, 6247, 3055, 2217, 993, 765, 701, 184];
  const barWidth = 28;
  let min = Math.min.apply(null, seriesData);
  let maxValue = Math.max.apply(null, seriesData);
  let iScale = Math.pow(10, String(maxValue).length - 1);
  maxValue = Math.ceil(maxValue / iScale) * iScale;
  option = {
    backgroundColor: "rgba(17, 42, 62, 1)", //"#012366",
    title: {
      text: "",
      top: 32,
      left: 18,
      textStyle: {
        color: "#00F6FF",
        fontSize: 24,
      },
    },
    grid: {
      left: 20,
      right: 40,
      bottom: "19%",
      containLabel: true,
    },
    tooltip: {
      show: true,
    },
    xAxis: {
      type: "category",
      data: xData,
      axisLine: {
        show: true,
        lineStyle: {
          color: "#fff",
        },
      },
      offset: 10,
      axisTick: {
        show: false,
      },
      axisLabel: {
        fontSize: 14,
      },
    },
    yAxis: {
      type: "value",
      axisLine: {
        show: true,
        lineStyle: {
          color: "white",
        },
      },
      splitLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        fontSize: 16,
      },
    },
    series: [
      {
        type: "pictorialBar",
        symbol: "rect",
        barWidth: "70%",
        z: -1,
        itemStyle: {
          color: {
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: "rgba(49, 79, 93, 0)",
              },
              {
                offset: 1,
                color: "rgba(96, 173, 255, 0.2)",
              },
            ],
          },
          borderColor: {
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: "rgba(255,255,255, 0)",
              },
              {
                offset: 1,
                color: "rgba(255,255,255, 0.5)",
              },
            ],
          },
        },
        tooltip: {
          show: false,
        },
        data: new Array(seriesData.length).fill(maxValue),
      },
      {
        type: "custom",
        renderItem: function (params, api) {
          const location = api.coord([api.value(0), api.value(1)]);
          return {
            type: "group",
            children: [
              {
                type: "CubeLeft",
                shape: {
                  api,
                  xValue: api.value(0),
                  yValue: api.value(1),
                  x: location[0],
                  y: location[1],
                  xAxisPoint: api.coord([api.value(0), 0]),
                  barWidth,
                },
                style: {
                  fill: "#2f5a9d",
                },
              },
              {
                type: "CubeRight",
                shape: {
                  api,
                  xValue: api.value(0),
                  yValue: api.value(1),
                  x: location[0],
                  y: location[1],
                  xAxisPoint: api.coord([api.value(0), 0]),
                  barWidth,
                },
                style: {
                  fill: "#2f5a9d",
                },
              },
              {
                type: "CubeTop",
                shape: {
                  api,
                  xValue: api.value(0),
                  yValue: api.value(1),
                  x: location[0],
                  y: location[1],
                  xAxisPoint: api.coord([api.value(0), 0]),
                  barWidth,
                },
                style: {
                  fill: "#2f5a9d",
                },
              },
            ],
          };
        },
        tooltip: {
          show: false,
        },
        data: new Array(seriesData.length).fill(maxValue - min),
      },
      {
        type: "custom",
        renderItem: (params, api) => {
          const location = api.coord([api.value(0), api.value(1)]);
          return {
            type: "group",
            children: [
              {
                type: "CubeLeft",
                shape: {
                  api,
                  xValue: api.value(0),
                  yValue: api.value(1),
                  x: location[0],
                  y: location[1],
                  xAxisPoint: api.coord([api.value(0), 0]),
                  barWidth,
                },
                style: {
                  fill: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    {
                      offset: 0,
                      color: "#9bfff5",
                    },
                    {
                      offset: 1,
                      color: "#6dd2ff",
                    },
                  ]),
                },
              },
              {
                type: "CubeRight",
                shape: {
                  api,
                  xValue: api.value(0),
                  yValue: api.value(1),
                  x: location[0],
                  y: location[1],
                  xAxisPoint: api.coord([api.value(0), 0]),
                  barWidth,
                },
                style: {
                  fill: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    {
                      offset: 0,
                      color: "#9bfff5",
                    },
                    {
                      offset: 1,
                      color: "#6dd2ff",
                    },
                  ]),
                },
              },
              {
                type: "CubeTop",
                shape: {
                  api,
                  xValue: api.value(0),
                  yValue: api.value(1),
                  x: location[0],
                  y: location[1],
                  xAxisPoint: api.coord([api.value(0), 0]),
                  barWidth,
                },
                style: {
                  fill: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    {
                      offset: 0,
                      color: "#9bfff5",
                    },
                    {
                      offset: 1,
                      color: "#6dd2ff",
                    },
                  ]),
                },
              },
            ],
          };
        },
        data: seriesData,
      },
      {
        type: "bar",
        label: {
          normal: {
            show: true,
            position: "top",
            fontSize: 16,
            color: "#fff",
            offset: [0, -10],
          },
        },
        itemStyle: {
          color: "transparent",
        },
        data: seriesData,
      },
    ],
  };
})();

(function () {
  // 半圆半分比饼图
  // 初始化数据
  let infoList = [
    { name: "综甲仪器设备", value: 1024 },
    { name: "CMA仪器设备", value: 2048 },
  ];
  let sum = 0;
  let legendData = [];
  infoList.forEach((item) => {
    sum += item.value * 1; // *1保证sum值为数值
    legendData.push(item.name);
  });
  infoList.push({
    name: "总数",
    value: sum,
    tooltip: { formatter: () => "" },
    itemStyle: { normal: { color: "rgba(0, 0, 0, 0)" } },
  });
  option = {
    backgroundColor: "#fff",
    color: ["rgba(141, 113, 226, 0.7)", "rgba(116, 178, 252, 0.7)"],
    tooltip: {
      trigger: "item",
      axisPointer: {
        type: "shadow",
      },
      formatter: function (param) {
        let str = "";
        let c = (param["value"] / sum) * 100; // 算出百分比
        c = c.toFixed(2);
        str = str + c + "%";
        return param.name + ": " + param["value"] + "/" + str;
      },
    },
    title: [
      {
        text:
          "{a|" +
          150 +
          " " +
          "}{a|" +
          " " +
          69.44 +
          "%" +
          "}\n{c|" +
          "综甲及CMA仪器设备" +
          "}",
        x: "center",
        y: "56%",

        textStyle: {
          rich: {
            a: {
              color: "rgba(23, 26, 29, 0.6000)",
              fontSize: 18,
              fontWeight: 700,
              height: 30,
            },

            c: {
              fontSize: 14,
              color: "rgba(23, 26, 29, 0.6000)",
              padding: [5, 0],
            },
          },
        },
      },
    ],
    legend: {
      itemWidth: 10,
      itemHeight: 10,
      itemGap: 20,
      // orient: 'vertical', // vertical 设置图例展示方向
      icon: "circle",
      data: legendData,

      bottom: "25%",
      width: 380,
      formatter: function (params) {
        let v = "";
        var num = "";
        for (let i = 0; i < infoList.length; i++) {
          if (infoList[i].name == params) {
            v = ((infoList[i].value / sum) * 100).toFixed(2) + "%";
            num = infoList[i].value;
          }
        }
        return params + "  " + num + "   " + v;
      },
    },

    series: [
      {
        type: "pie",
        startAngle: -180,
        radius: ["55%", "75%"],
        center: ["50%", "65%"],
        data: infoList,
        labelLine: {
          show: false,
        },
        label: {
          show: false,
          position: "center",
        },
        itemStyle: {
          emphasis: {
            shadowBlur: 10,
            shadowOffsetX: 10,
            shadowColor: "rgba(0, 0, 0, 0.5)",
          },
        },
      },
    ],
  };
})();

(function () {
  // 仪表盘
  var getmax = [5];
  var getvalue = [3.2];
  var axislineColor = new echarts.graphic.LinearGradient(0, 0, 1, 0, [
    {
      offset: 0,
      color: "#2E64EF",
    },
    {
      offset: 1,
      color: "#6D9BFF",
    },
  ]);
  option = {
    series: [
      {
        center: [50, 80], //仪表的位置
        type: "gauge", //统计图类型为仪表
        radius: "97%", //统计图的半径大小
        min: 0, //最小刻度
        max: 100, //最大刻度
        splitNumber: 10, //刻度数量
        startAngle: 0, //开始刻度的角度
        endAngle: 180, //结束刻度的角度
        axisLine: {
          //设置默认刻度盘上的刻度不显示，重新定义刻度盘
          show: false,
          lineStyle: {
            width: 1,
            color: [[1, "rgba(255,255,255,0)"]],
          },
        }, //仪表盘轴线
        axisTick: {
          show: true,
          splitNumber: 0, //刻度的段落数
          lineStyle: {
            color: "#fff",
            width: 0, //刻度的宽度
          },
          length: 0, //刻度的长度
        }, //刻度样式
        splitLine: {
          //文字和刻度的偏移量
          show: true,
          length: -120, //便宜的长度
          lineStyle: {
            color: "#fff",
          },
        },
      },
      {
        radius: "90%",
        center: ["50%", "50%"],
        min: 0,
        max: getmax,
        startAngle: 180,
        endAngle: 0,
        type: "gauge",
        axisLabel: {
          show: false,
        },
        detail: {
          show: true,
          //formatter: '1\n性格指数',
          formatter: ["{value}", "{name|性格指数}"].join("\n"),
          rich: {
            name: {
              fontSize: 16,
              lineHeight: 30,
              color: "#666666",
            },
          },
          color: "#4E81F7",
          fontSize: 36,
          fontWeight: "bolder",
          offsetCenter: [-0, -30],
        },

        axisLine: {
          lineStyle: {
            width: 30,
            color: [
              [getvalue / getmax, axislineColor],
              [1, "#DCDCDC"],
            ],
          },
        },
        pointer: {
          show: false,
        },
        itemStyle: {
          color: "#DCDCDC",
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
        },
        data: [
          {
            value: getvalue,
          },
        ],
      },
    ],
  };
})();

(function () {
  // 环形图
  let list = [
    { percentage: 3.2258, name: "医养健康", value: 1 },
    { percentage: 0, name: "文化创意", value: 2 },
    { percentage: 9.6774, name: "新一代信息技术产业", value: 3 },
    { percentage: 38.7097, name: "新能源新材料", value: 12 },
    { percentage: 3.2258, name: "现代海洋", value: 1 },
    { percentage: 0, name: "现代金融服务", value: 0 },
    { percentage: 3.2258, name: "现代高效农业", value: 1 },
    { percentage: 0, name: "精品旅游", value: 5 },
    { percentage: 9.6774, name: "高端化工", value: 3 },
    { percentage: 32.2581, name: "高端装备产业", value: 10 },
  ];
  var nameArray = list.map((item) => {
    return (
      item.name +
      "\t\t\t" +
      item.value +
      "个" +
      "\t\t\t" +
      item.percentage +
      "%"
    );
  });
  var img = "../../img/zhsq/radian.png";
  var color = [
    "#2ca1ff",
    "#0adbfa",
    "#febe13",
    "#65e5dd",
    "#7b2cff",
    "#fd5151",
    "#f071ff",
    "#85f67a",
    "#0baefd",
    "#fdcd0b",
    "#0bfdab",
    "#ff5353",
    "#ff72cb",
    "#8488ff",
  ];
  var data = [];
  for (var i = 0; i < list.length; i++) {
    data.push(
      {
        value: list[i].value,
        name:
          list[i].name +
          "\t\t\t" +
          list[i].value +
          "个" +
          "\t\t\t" +
          list[i].percentage +
          "%",
        itemStyle: {
          normal: {
            borderWidth: 2,
            shadowBlur: 5,
            borderRadius: 5,
            borderColor: color[i],
            shadowColor: color[i],
          },
        },
      },
      {
        value: 1,
        name: "",
        itemStyle: {
          normal: {
            label: {
              show: false,
            },
            labelLine: {
              show: false,
            },
            color: "rgba(0, 0, 0, 0)",
            borderColor: "rgba(0, 0, 0, 0)",
            borderWidth: 0,
          },
        },
      }
    );
  }
  option = {
    backgroundColor: "#061740",
    color: color,
    tooltip: {
      show: false,
    },
    title: {
      text: "签约项目分类",
      left: "18%",
      top: "center",
      textStyle: {
        color: "#ffffff",
        fontWeight: "bold",
        fontSize: "1.5rem",
      },
    },
    legend: [
      {
        icon: `path://M881.387 297.813c38.08 65.387 57.28 136.747 57.28 214.187s-19.094 148.8-57.28 214.187c-38.187 65.28-89.92 117.12-155.2 155.2S589.44 938.667 512 938.667s-148.8-19.094-214.187-57.28c-65.28-38.08-117.013-89.814-155.306-155.307C104.427 660.8 85.333 589.44 85.333 512c0-77.333 19.094-148.693 57.28-214.187 38.08-65.28 89.814-117.013 155.307-155.306C363.2 104.533 434.56 85.333 512 85.333c77.333 0 148.693 19.094 214.187 57.28 65.28 38.187 117.013 89.92 155.2 155.2z m-217.707-47.36C617.387 223.467 566.827 209.92 512 209.92s-105.387 13.547-151.68 40.533-82.987 63.68-109.973 109.974c-26.987 46.293-40.534 96.853-40.534 151.68s13.547 105.386 40.534 151.68c26.986 46.293 63.68 82.986 109.973 109.973 46.293 26.987 96.853 40.533 151.68 40.533s105.387-13.546 151.68-40.533c46.293-26.987 82.987-63.68 109.973-109.973 26.987-46.294 40.534-96.854 40.534-151.68s-13.547-105.387-40.534-151.68c-27.093-46.294-63.786-82.987-109.973-109.974z`,
        orient: "vertical",
        data: nameArray,
        left: "right",
        top: "center",
        align: "left",
        itemGap: 5,
        textStyle: {
          color: "rgba(36, 173, 254, 1)",
          fontSize: "1rem",
        },
        //图例标记的图形高度
        itemHeight: 10,
        //图例标记的图形宽度
        itemWidth: 10,
      },
    ],
    toolbox: {
      show: false,
    },
    series: [
      {
        name: "",
        type: "pie",
        clockWise: false,
        radius: ["120%", "140%"],
        width: "55%",
        height: "55%",
        hoverAnimation: false,
        center: ["50%", "50%"],
        top: "center",
        itemStyle: {
          normal: {
            label: {
              show: false,
            },
          },
        },
        data: data,
      },
    ],
  };
})();

(function () {
  // 雷达图
  const legendData = ["工业噪声", "交通噪声"]; //图例
  const color = ["#4BFFFC", "#fdb357"]; //线条边框颜色

  const tooltip = {
    show: true,
    backgroundColor: "rgba(8,49,107,0.9)", //设置背景颜色
    borderColor: "rgba(8,49,107,0.9)", //设置边框颜色
    textStyle: {
      color: "white", //设置文字颜色
    },
  };
  const indicator = [
    {
      name: "收集",
      max: 3000,
    },
    {
      name: "贮存",
      max: 3000,
    },
    {
      name: "处置",
      max: 3000,
    },
    {
      name: "利用",
      max: 3000,
    },
  ];
  const dataArr = [
    {
      name: "危废量",
      value: [2512, 1500, 1360, 1900],
      symbolSize: 2,
      symbol: "circle",

      lineStyle: {
        width: 1,
      },
      areaStyle: {
        // 单项区域填充样式
        color: {
          type: "linear",
          x: 0, //右
          y: 0, //下
          x2: 1, //左
          y2: 1, //上
          colorStops: [
            {
              offset: 0,
              color: color[0],
            },
            {
              offset: 0.5,
              color: "rgba(0,0,0,0)",
            },
            {
              offset: 1,
              color: color[0],
            },
          ],
          global: false,
        },
        opacity: 1, // 区域透明度
      },
    },
  ];

  let option = {
    color,
    tooltip,
    radar: {
      center: ["50%", "50%"], //圆心坐标距离左边和上边的距离
      radius: ["1%", "75%"], //内外半径，不写默认是75%
      startAngle: 90, //可以旋转图形
      shape: "polygon",
      axisName: {
        color: "#fff",
        fontSize: 12,
      },
      indicator: indicator,
      splitArea: {
        show: false, //默认显示颜色分割区域，不需要显示
      },
      axisLine: {
        show: true, //是否显示十字交叉线
        //指向外圈文本的分隔线样式
        lineStyle: {
          color: "rgba(110,127,138,0.8)", //线条颜色
        },
      },
      axisLabel: {
        show: false,
      },
      splitLine: {
        //雷达一圈圈
        show: true,
        lineStyle: {
          type: "solid",
          color: "rgba(110,127,138,0.8)", // 雷达一圈圈颜色分隔线颜色
          width: 1, // 分隔线线宽
        },
      },
    },
    series: [
      {
        type: "radar",
        data: dataArr,
      },
    ],
  };
})();

(function () {
  //水球图
  /*
请不要直接cv发布谢谢，至少保证有你自己的东西在里面，一点改动没有，直接cv让人恶心
请不要直接cv发布谢谢，至少保证有你自己的东西在里面，一点改动没有，直接cv让人恶心
请不要直接cv发布谢谢，至少保证有你自己的东西在里面，一点改动没有，直接cv让人恶心
重要的事情说三遍，没有脸的可以直接cv发布哈
*/
  var option = {
    backgroundColor: "#050038",
    title: {
      text: "",
      textStyle: {
        fontWeight: "normal",
        fontSize: 25,
        color: "rgb(97, 142, 205)",
      },
    },
    series: [
      {
        type: "liquidFill",
        radius: "45%",
        center: ["50%", "50%"],
        data: [0.5, 0.5, 0.5], // data个数代表波浪数
        backgroundStyle: {
          borderWidth: 1,
          color: "rgb(255,0,255,0.1)",
        },
        // 修改波浪颜色
        // color:['yellow'], 所有波浪一个颜色
        // color:['yellow','red','pink'], 每个波浪不同颜色，颜色数组长度为对应的波浪个数
        label: {
          normal: {
            formatter: (0.5 * 100).toFixed(2) + "%",
            textStyle: {
              fontSize: 50,
            },
          },
        },
        outline: {
          show: false,
        },
      },
      {
        type: "pie",
        center: ["50%", "50%"],
        radius: ["50%", "52%"],
        hoverAnimation: false,
        data: [
          {
            name: "",
            value: 500,
            labelLine: {
              show: false,
            },
            itemStyle: {
              color: "#5886f0",
            },
            emphasis: {
              labelLine: {
                show: false,
              },
              itemStyle: {
                color: "#5886f0",
              },
            },
          },
          {
            //画中间的图标
            name: "",
            value: 4,
            labelLine: {
              show: false,
            },
            itemStyle: {
              color: "#ffffff",
              normal: {
                color: "#5886f0",
                borderColor: "#5886f0",
                borderWidth: 20,
                // borderRadius: '100%'
              },
            },
            label: {
              borderRadius: "100%",
            },
            emphasis: {
              labelLine: {
                show: false,
              },
              itemStyle: {
                color: "#5886f0",
              },
            },
          },
          {
            // 解决圆点过大后续部分显示明显的问题
            name: "",
            value: 4,
            labelLine: {
              show: false,
            },
            itemStyle: {
              color: "#5886f0",
            },
            emphasis: {
              labelLine: {
                show: false,
              },
              itemStyle: {
                color: "#5886f0",
              },
            },
          },
          {
            //画剩余的刻度圆环
            name: "",
            value: 88,
            itemStyle: {
              color: "#050038",
            },
            label: {
              show: false,
            },
            labelLine: {
              show: false,
            },
            emphasis: {
              labelLine: {
                show: false,
              },
              itemStyle: {
                color: "rgba(255,255,255,0)",
              },
            },
          },
        ],
      },
    ],
  };
})();
