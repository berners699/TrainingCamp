import { upperFirst } from "./utils";
// 组件的类型声明文件模板
export default function genTypesTemplate(name: string) {
    // 属性类型声明和属性类型
    const propsTypeName = upperFirst(name) + 'Props';
    const propsName = name + 'Props'

    return `\
import type { ExtractPropTypes, PropType } from 'vue'

export const ${propsName} = {} as const
export const ${propsTypeName} = ExtractPropTypes<typeof ${propsName}>
`;
}