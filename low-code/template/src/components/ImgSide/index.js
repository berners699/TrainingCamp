import { isImgComponent } from "../../layout/Left";
import { useCanvasByContext } from '../../store/hooks';
import styles from './index.less'

const defaultStyle = {
    position: "absolute",
    top: 1,
    left: 0,
    width: 80,
    height: 80,
    borderRadius: "0%",
    borderStyle: "none",
    borderWidth: "0",
    borderColor: "#ffffff00"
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
                        onClick={()=> addCmp({ ...item, type: isImgComponent })}
                        className={styles.item}>
                            <img src={item.value} alt="" />
                        </li>;
                    })
                }
            </ul>
        </div>
    )
}