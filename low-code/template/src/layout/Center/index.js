import { useCallback, useEffect } from 'react'
import { useCanvasByContext } from '@/store/hooks' 
import styles from "./index.less";
import Cmp from '@/components/Cmp'

export default function Center(props) {
  const canvas = useCanvasByContext()
  const canvasData = canvas.getCanvas()
  const { style, cmps } = canvasData;
  const onDrop = useCallback((e) => {
    
    const endX = e.pageX;
    const endY = e.pageY;
    const start = e.dataTransfer.getData('text').split(',');
    const disX = endX - start[0];
    const disY = endY - start[1];
    
    const selectedCmp = canvas.getSelectedCmp();
    const oldStyle = selectedCmp.style
    const top = oldStyle.top + disY;
    const left = oldStyle.left + disX;

    canvas.updateSelectedCmp({top, left})
  }, [])
  const allowDrop = useCallback((e) => {
    e.preventDefault();
  }, [])

  const selectedIndex = canvas.getSelectedCmpIndex();

  useEffect(() => {
    document.getElementById('center').addEventListener('click', (e) => {
      canvas.setSelectedCmpIndex(-1);
    })
  }, [])
  
  return (
    <div id="center" className={styles.main}>
      <div className={styles.canvas}
        style={{...canvasData.style,
          backgroundImage: `url(${canvasData.style.backgroundImage})`,
        }}
        onDrop={onDrop}
        onDragOver={allowDrop}
        >
        {
          cmps.map((cmp, idex) => {
            return <Cmp
                    key={cmp.key}
                    cmp={cmp}
                    selected={selectedIndex === idex}
                    index={idex}
                  />
          })
        }
      </div>
    </div>
  );
}
