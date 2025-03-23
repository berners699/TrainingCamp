import React, { Component } from 'react';
import classNames from "classnames";
import styles from "./index.less";
import { CanvasContext } from '@/Context';
import Text from '@/components/Text';
import Img from '@/components/Img'

export default class Cmp extends Component {
    static contextType = CanvasContext;

    onDragStart = (e) => {
        this.setSelected(e);
        // 拖拽的开始位置
        const startX = e.pageX;
        const startY = e.pageY;
        e.dataTransfer.setData('text', startX + ',' + startY);
    };
    setSelected = (e) => {
        e.stopPropagation();
        this.context.setSelectedCmpIndex(this.props.index);
    }
    // 伸缩组件
    onMouseDown = (e) => {
        const direction = e.target.dataset.direction;
        if (!direction) return;

        e.stopPropagation();
        e.preventDefault();

        let startX = e.pageX;
        let startY = e.pageY;

        const { cmp } = this.props;

        const move = (e) => {
            const x = e.pageX;
            const y = e.pageY;

            let disX = x - startX;
            let disY = y - startY;

            let newStyle = {};
            // todo top left
            if (direction.indexOf('top') >= 0) {
                disY = 0 - disY;
                newStyle.top = cmp.style.top - disY;
            }
            if (direction.indexOf('left') >= 0) {
                disX = 0 - disX;
                newStyle.left = cmp.style.left - disX;
            }
            Object.assign(newStyle, {
                width: cmp.style.width + disX,
                height: cmp.style.height + disY
            });

            this.context.updateSelectedCmp(newStyle);

            startX = x;
            startY = y;
        }
        
        const up = () => {
            document.removeEventListener('mousemove', move);
            document.removeEventListener('mouseup', up);
        };
        document.addEventListener('mousemove', move);
        document.addEventListener('mouseup', up);
    }
    render() {
        const { cmp, selected } = this.props;
        const { style } = cmp;
        const { width, height } = style;
        return (
            <div
                className={styles.main}
                draggable="true"
                onDragStart={this.onDragStart}
                onClick={this.setSelected}>
                {/* 组件本身 */}
                <div
                    className={styles.cmp}
                    style={style}

                >
                    {getCmp(cmp)}
                </div>
                {/* 组件功能，选中的样式 */}
                <ul
                    className={classNames(
                        styles.editStyle,
                        selected ? styles.selected : styles.unselected)
                    }
                    style={{
                        top: style.top - 2,
                        left: style.left - 2,
                        width: style.width,
                        height: style.height
                    }}
                    onMouseDown={this.onMouseDown}>
                    <li
                        className={styles.stretchDot}
                        style={{ top: -8, left: -8 }}
                        data-direction="top, left"
                    />

                    <li
                        className={styles.stretchDot}
                        style={{
                            top: -8,
                            left: width / 2 - 8,
                        }}
                        data-direction="top"
                    />

                    <li
                        className={styles.stretchDot}
                        style={{ top: -8, left: width - 8 }}
                        data-direction="top right"
                    />

                    <li
                        className={styles.stretchDot}
                        style={{ top: height / 2 - 8, left: width - 8 }}
                        data-direction="right"
                    />

                    <li
                        className={styles.stretchDot}
                        style={{
                            top: height - 8,
                            left: width - 8,
                        }}
                        data-direction="bottom right"
                    />

                    <li
                        className={styles.stretchDot}
                        style={{
                            top: height - 8,
                            left: width / 2 - 8,
                        }}
                        data-direction="bottom"
                    />

                    <li
                        className={styles.stretchDot}
                        style={{
                            top: height - 8,
                            left: -8,
                        }}
                        data-direction="bottom left"
                    />
                    <li
                        className={styles.stretchDot}
                        style={{
                            top: height / 2 - 8,
                            left: -8,
                        }}
                        data-direction="left"
                    />
                </ul>
            </div>
        );
    }
}

function getCmp(cmp) {
    switch(cmp.type) {
        case 1: return <Text {...cmp} />;
        case 2: return <Img {...cmp}/>;
        default: return null;
    }
}