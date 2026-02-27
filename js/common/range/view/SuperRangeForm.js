/**
 * @Description:所有范围值表单的父类
 * 添加了一些作为field时必须有的方法
 * @author nan
 * @date 2024/10/30
 */

Ext.define('CGP.common.range.view.SuperRangeForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.super_range_form',
    skuAttribute: null,
    contentAttributeStore: null,
    autoScroll: true,
    layout: 'vbox',
    defaults: {
        margin: '5 25',
        width: '100%',
        allowBlank: false,
    },
    isValidForItems: true,
    useForEach: true,
    resizable: true,
    fieldLabel: null,
    getErrors: function () {
        return this.errors;
    },
    getFieldLabel: function () {
        return this.fieldLabel;
    },
    getName: function () {
        return this.name;
    },
})