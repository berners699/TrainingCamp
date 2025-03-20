import { ensureDirSync } from 'fs-extra'
import { resolve } from 'path'
import { lightBlue, lightGreen } from 'kolorist'
import { writeFileSync, WriteFileOptions } from 'fs'
import genCoreTemplate from '../template/core'
import genTypesTemplate from '../template/types'
import genStyleTemplate from '../template/style'
import genTestTemplate from '../template/test'
import genIndexTemplate from '../template/index'

export interface ComponentMeta {
  name: string,
  ttitle: string,
  category: string
}

const WRITE_FILE_OPTIONS = { encoding: 'utf-8' } as WriteFileOptions

export default function createComponent(meta: ComponentMeta) {
    const { name, ttitle, category } = meta

    // 拼接组件目录
    const componentDir = resolve('../src', name)

    // 其他核心文件目录：组件源文件、类型、样式、测试
    const compSrcDir = resolve(componentDir, 'src')
    const compStyleDir = resolve(componentDir, 'style')
    const compTestDir = resolve(componentDir, 'test')

    ensureDirSync(compSrcDir)
    ensureDirSync(compStyleDir)
    ensureDirSync(compTestDir)

    // 文件和内容创建
    const coreFilePath = resolve(compSrcDir, `${name}.tsx`)
    writeFileSync(coreFilePath, genCoreTemplate(name), WRITE_FILE_OPTIONS)

    // 组件类型文件
    const typesFilePath = resolve(compSrcDir, `${name}-type.ts`)
    writeFileSync(typesFilePath, genTypesTemplate(name), WRITE_FILE_OPTIONS)

    // 组件样式文件
    const styleFilePath = resolve(compStyleDir, `${name}.scss`)
    writeFileSync(styleFilePath, genStyleTemplate(name), WRITE_FILE_OPTIONS)

    // 组件测试文件
    const testFilePath = resolve(compTestDir, `${name}.test.ts`)
    writeFileSync(testFilePath, genTestTemplate(name), WRITE_FILE_OPTIONS)

    // 组件索引文件
    const indexFilePath = resolve(componentDir, `index.ts`)
    writeFileSync(indexFilePath, genIndexTemplate(name), WRITE_FILE_OPTIONS)

    // 创建成功通知
    console.log(lightGreen(`√组件${name}目录创建成功`))
    console.log(lightBlue(`√组件目录：${componentDir}`))
}

