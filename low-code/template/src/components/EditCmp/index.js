import { useCanvasByContext } from '@/store/hooks'
import Item from '@/lib/Item'
import styles from './index.less'
export default function EditCmp() {
    const canvas = useCanvasByContext()
    const style = canvas.getCanvas().style

    const { value } = style;
    const handleStyleChange = (e, {name, value}) => {
        canvas.updateCanvasStyle({ [name]: value });
    }
    return (
        <div className={styles.main}>
            <div className={styles.title}>组件属性</div>
            <Item label="描述：">
                <input type="text"
                    className={styles.itemRight}
                    value={value}
                    onChange={(e)=> {
                        handleStyleChange(e, {name: 'width', value: e.target.value - 0})
                    }}
                />
            </Item>
        </div>
    )
}