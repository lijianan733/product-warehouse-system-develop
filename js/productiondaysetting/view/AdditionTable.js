Ext.define("CGP.productiondaysetting.view.AdditionTable", {
    alias: 'widget.additionTable',
    extend: 'Ext.ux.form.field.UxFieldSet',
    width: 1000,
    autoScroll: true,
    productId: null,
    contextStore: null,
    contextData: null,
    legendItemConfig: {
        deleteBtn: {
            hidden: false,
            disabled: false,
        }
    },
    style: {
        borderRadius: '8px',
    },
    diySetValue: function (data) {
        var me = this;
        var items = me.items.items;
        if (data) {
            items.forEach(item => {
                var name = item.getName();
                var itemData = data[name];
                if (item.diySetValue) {
                    item.diySetValue(itemData);
                } else {
                    item.setValue(itemData);
                }
            })
        }
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'numberfield',
                itemId: 'index',
                name: 'index',
                hidden: true,
                allowBlank: true,
                width: 300,
                fieldLabel: i18n.getKey('index'),
            },
            {
                xtype: 'condition_field_container',
                name: 'conditionDto',
                itemId: 'conditionDto',
                margin: '5 0',
                productId: me.productId,
                width: '100%',
                fieldLabel: i18n.getKey('condition'),
                labelWidth: 75,
                contextStore: me.contextStore,
                contextData: me.contextData,
                contentTemplate: {},
                diyGetValue: function () {
                    var me = this;
                    var conditionData = me.getValue();
                    return conditionData;
                },
                diySetValue: function (data) {
                    var me = this;
                    if (data) {
                        me.setValue(data);
                    }
                },
            },
            {
                xtype: 'uxfieldcontainer',
                width: '100%',
                name: 'table',
                margin: '5 0',
                itemId: 'table',
                autoScroll: true,
                layout: 'fit',
                defaults: {},
                isValid: function () {
                    var me = this;
                    return me.getComponent('table').isValid();
                },
                getName: function () {
                    return this.name;
                },
                diyGetValue: function () {
                    var me = this;
                    var result = [];
                    var items = me.items.items;
                    items.forEach(item => {
                        if (item.diyGetValue) {
                            result = item.diyGetValue();
                        } else {
                            result = item.getValue();
                        }
                    });
                    return result;
                },
                diySetValue: function (data) {
                    var me = this;
                    var table = me.getComponent('table');
                    var store = table.getStore();
                    store.proxy.data = data;
                    store.load();
                },
                items: [{
                    xtype: 'table',
                    itemId: 'table',
                    name: 'table',
                    width: '100%',
                    allowBlank: false,
                    tableId: 'table' + me.count,
                    labelWidth: 75,
                    fieldLabel: i18n.getKey('生产时间规则'),
                    store: Ext.create('CGP.productiondaysetting.store.QtyTableProductionDayStore', {
                        proxy: {
                            type: 'pagingmemory'
                        },
                        data: []
                    }),
                }]
            },
        ];
        me.callParent();
    }
})