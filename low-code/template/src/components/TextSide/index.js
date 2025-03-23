import { isTextComponent } from "@/layout/Left";
import { useCanvasByContext } from '@/store/hooks';
import styles from './index.less'
import { defaultCommonStyle } from "@/utils/const";

const defaultStyle = {
    ...defaultCommonStyle,
    height: 30,
    lineHeight: "30px",
    fontSize: 12,
    fontWeight: "normal",
    color: "#000",
    backgroundColor: "#ffffff00",
    textAlign: "left"
};

const settings = [
    {
        value: "标题",
        style: {
            ...defaultStyle,
            fontSize: 28,
            height: 50,
            lineHeight: "50px",
        },
    },
    {
        value: "正文",
        style: defaultStyle,
    },
];

export default function DetailList() {
    const canvas = useCanvasByContext()
    const addCmp = (_cmp) => {
        canvas.addCmp(_cmp);

        console.log('----- --- ', _cmp)
    }
    return (
        <div className={styles.main}>
            <ul className={styles.box}>
                {
                    settings.map((item) => {
                        return <li
                        key={item.value}
                        onClick={()=> addCmp({ ...item, type: isTextComponent})}
                        className={styles.item}>
                            {item.value}
                        </li>;
                    })
                }
            </ul>
        </div>
    )
}