/**
 * @Description: 自定义的校验列表
 * @author nan
 * @date 2023/10/9
 */
Ext.apply(Ext.form.field.VTypes, {
    //code字段的通用校验方法,只允许输入数字,大小写字母,-,_的组合
    code: function (val, field) {
        var codeRegex = /^[a-zA-Z0-9_-]+$/;
        return codeRegex.test(val);
    },
    codeText: '只允许输入数字,大小写字母,-,_',
    codeMask: /^[a-zA-Z0-9_-]+$/,
    /**
     * 非负数
     * @param val
     * @param field
     */
    nonNegative: function (val, field) {
        return val >= 0;
    },
    nonNegativeText: '该字段不允许负数',


});
