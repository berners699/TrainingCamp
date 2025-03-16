import {useState} from "react";

function useTaggle() {
    const [value, setValue] = useState(true);
    const toggle = () => setValue(!value);
    return {
        value, toggle
    }
}
export default useTaggle;