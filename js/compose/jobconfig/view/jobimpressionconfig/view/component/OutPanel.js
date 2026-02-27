/**
 * @author xiu
 * @date 2023/8/11
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.component.OutPanel", {
    extend: 'Ext.panel.Panel',
    alias: 'widget.outpanel',
    layout: 'border',
    border: false,
    rawData: null,
    productId: null,
    contextData: null,
    contextAttributeStore: null,
    getValue: function () {
        var me = this;
        return me.getComponent('leftGrid').getValue();
    },
    setValue: function (data) {
        var me = this;
        var leftGrid = me.getComponent('leftGrid');
        leftGrid.setValue(data);
    },
    isValid: function () {
        var me = this;
        var leftGrid = me.getComponent('leftGrid');
        return leftGrid.isValid();
    },
    getErrors: function () {
        var me = this;
        return '该配置必须完备'
    },
    getFieldLabel: function () {
        return '映射规则'
    },
    getName: function () {
        return this.name;
    },
    initComponent: function () {
        var me = this;
        var centerGrid = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.component.CenterGrid', {
            region: 'center',
            itemId: 'centerGrid',
            width: 500,
            height: 500,
            valueName: i18n.getKey('value'),
            contentAttributeStore: me.contextAttributeStore,
        });

        var leftGrid = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.component.LeftGridPanel', {
            region: 'west',
            itemId: 'leftGrid',
            width: 250,
            centerGridStore: centerGrid.store
        });

        me.items = [leftGrid, centerGrid];
        me.callParent();
    }
})