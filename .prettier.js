module.exports = {
  printWidth: 100, // 一行最多 100 字符（默认 80）
  tabWidth: 2, // 缩进 2 空格（默认 2）
  useTabs: false, // 不使用制表符（默认 false）
  semi: false, // 语句末尾不加分号（默认 true）
  singleQuote: true, // 使用单引号（默认 false，双引号）
  quoteProps: 'as-needed', // 对象属性仅在必要时加引号（默认 'as-needed'）
  jsxSingleQuote: true, // JSX 中使用单引号（默认 false）
  trailingComma: 'es5', // 数组/对象最后一个元素加逗号（默认 'es5'，支持 ES5 语法）
  bracketSpacing: true, // 对象字面量括号间加空格（如 { foo: bar }，默认 true）
  bracketSameLine: false, // 标签的闭合括号不换行（默认 false，换行）
  arrowParens: 'avoid', // 箭头函数参数只有一个时不加括号（如 (x) => x → x => x，默认 'avoid'）
  proseWrap: 'preserve', // Markdown 文件不自动换行（默认 'preserve'）
  htmlWhitespaceSensitivity: 'css', // HTML 空白字符敏感度（默认 'css'）
  endOfLine: 'auto', // 行尾换行符（自动适配系统，默认 'auto'）
  singleAttributePerLine: false, // 单个属性不强制换行（默认 false）
};