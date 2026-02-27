/**
 * Created by nan on 2021/7/21
 * 包含grid的fieldSet
 */
Ext.define('CGP.mmaterialprocess.processcharacterdescription.view.OutFieldSet', {
    extend: 'Ext.form.FieldSet',
    alias: 'widget.outfieldset',
    collapsible: true,
    border: '1 0 0 0 ',
    collapsed: false,
    layout: 'fit',
    getValue: function () {
        var me = this;
        return me.items.items[0].getValue();
    },
    setValue: function (data) {
        var me = this;
        return me.items.items[0].setValue(data);
    },
    getName: function () {
        return this.name;
    },
    isValid: function () {
        return this.items.items[0].isValid();
    },
    constructor: function (config) {
        var me = this;
        config.title = "<font style= 'font-size:15px;color:green;font-weight: bold'>" + config.title + '</font>';
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        me.callParent();
    }
})