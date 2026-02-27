/**
 * Created by nan on 2026/2/12
 *  数值输入组件，的默认小数位数改为5位
 */
Ext.define('Ext.ux.override.NumberField', {
    override: 'Ext.form.field.Number',
    decimalPrecision: 5,//系统源代码默认保留2位，然后四舍五入
});
