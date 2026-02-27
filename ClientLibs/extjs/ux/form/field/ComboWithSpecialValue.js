/**
 * Created by nan on 2021/3/2
 * 为了区别输入的null,undefine,''
 */
Ext.define('Ext.ux.form.field.ComboWithSpecialValue', {
    //这种方式，使界面没法输入null，和undefined这两个字符串数据，
    //这两个字符串都会变成其基础类型
    extend: 'Ext.form.field.ComboBox',
    alias: 'widget.combowithSsecialvalue',
    valueField: 'value',
    displayField: 'display',
    name: 'combo',
    itemId: 'combo',
    store: Ext.create('Ext.data.Store', {
        fields: [{
            name: 'value',
            type: 'object'
        }, 'display'],
        data: [
            {
                value: 'null',
                display: 'null'
            }, {
                value: 'undefined',
                display: 'undefined'
            }
        ]
    }),
    diySetValue: function (value) {
        var me = this;
        if (value === null) {
            me.setValue('null');
        } else if (value === undefined) {
            me.setValue('undefined');
        } else {
            me.setValue(value);
        }
    },
    diyGetValue: function () {
        var me = this;
        var data = me.getValue();
        if (data === 'null') {
            return null;
        } else if (data === 'undefined') {
            return undefined;
        } else {
            return data;
        }
    }
})
