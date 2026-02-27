/**
 * 切换按钮,开关按钮
 * @Author: miao
 * @Date: 2022/2/25
 */
Ext.define('Ext.ux.form.field.ToggleButton', {
    extend: 'Ext.button.Button',
    alias: 'widget.togglebutton',
    width: 40,
    height: 32,
    border: false,
    value: false,
    componentCls: 'btnOnlyIconV2',
    iconCls: 'toggle_off',
    clickFun: null,
    constructor: function (config) {
        var me = this;
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        if (me.value == true) {
            me.iconCls = 'toggle_on';
        }
        me.callParent();
        me.on('click', me.clickFun || function (comp) {
            comp.setValueAndImage();
        });
    },
    setToggleValue: function (data) {
        var comp = this;
        comp.value = data ? data : !comp.value;
    },
    setValueAndImage: function (data) {
        var comp = this;
        comp.setToggleValue(data);
        comp.toggleBGImage();
    },
    toggleBGImage: function () {
        var comp = this;
        var value = comp.value;
        if (value) {
            comp.setIconCls('toggle_on');
        } else {
            comp.setIconCls('toggle_off');
        }
    },
    getValue: function () {
        var me = this;
        return me.value;
    },
    setValue: function (data) {
        var me = this;
        me.value = data;
    }
});