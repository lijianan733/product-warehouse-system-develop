/**
 * @author xiu
 * @date 2023/8/11
 */
Ext.Loader.syncRequire([
    'CGP.common.condition.view.ConditionValueGrid'
])
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.component.CenterGrid", {
    extend: 'CGP.common.condition.view.ConditionValueGrid',
    resourceName: i18n.getKey('condition'),
    contentAttributeStore: null,
    conditionController: null,
    alias: 'widget.centergrid',
    disabled: true,
    initComponent: function () {
        var me = this;
        me.conditionController = Ext.create('CGP.common.condition.controller.Controller');
        var newData = {
            "clazz": "com.qpp.cgp.domain.bom.attribute.RtAttributeDef",
            "code": "outputValue",
            "name": "outputValue",
            "valueType": "Number",
            "arrayType": "NON",
            "options": []
        }
        me.outputValueComponent = me.conditionController.createFieldByRtAttribute(newData, null, null, [], 'id');
        me.winConfig.formConfig.items[3] = me.outputValueComponent;
        me.winConfig.formConfig.items[1] = {
            xtype: 'hiddenfield',
            name: 'outputValueType',
            itemId: 'outputValueType',
            value: 'Number',
        };
        me.callParent();
        me.on('afterrender', function () {
            var toolbar = me.getDockedItems('toolbar[dock="top"]')[0];
            toolbar.setDisabled(true);
        })
    },
    refreshData: function (data, record) {
        var me = this;
        var toolbar = me.getDockedItems('toolbar[dock="top"]')[0];
        me.setDisabled(false);
        if (record) {
            toolbar.setDisabled(false);
        } else {
            toolbar.setDisabled(true);
        }
        if (data) {
            me.setReadOnly(false);
            me.store.proxy.data = (data);
            me.store.load();
        } else {
            me.setReadOnly(true);
            me.store.proxy.data = [];
            me.store.load();
        }
    },
})

