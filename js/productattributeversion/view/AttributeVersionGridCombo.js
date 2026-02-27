/**
 * @author nan
 * @date 2025/8/6
 * @description  属性版本的gridCombo选择器
 */
Ext.Loader.syncRequire([
    'CGP.productattributeversion.store.ProductAttributeVersionStore'
])
Ext.define("CGP.productattributeversion.view.AttributeVersionGridCombo", {
    extend: 'Ext.form.field.GridComboBox',
    alias: 'widget.attribute_version_gridcombo',
    allowBlank: false,
    displayField: '_id',
    valueField: '_id',
    multiSelect: false,
    editable: false,
    matchFieldWidth: false,
    productId: '',//产品id，必填
    diyGetValue: function () {
        var me = this;
        return me.getArrayValue();
    },
    diySetValue: function (data) {
        var me = this;
        me.setValue(data);
        me.setValue(data);
    },
    setFilterValue: function (name, value) {
        var me = this;
        var filter = me.filter;
        var picker = me.getPicker();
        var grid = picker.grid;
        if (filter) {
            filter.items.items.map(function (item) {
                if (item.name == name) {
                    item.setValue(value);
                }
            });
            grid.store.load();
        } else {
            grid.on('afterrender', function () {
                var filter = me.filter;
                filter.items.items.map(function (item) {
                    if (item.name == name) {
                        item.setValue(value);
                    }
                });
                grid.store.load();
            }, grid, {
                single: true,
            });
        }
    },
    initComponent: function () {
        var me = this;
        var store = me.store = me.store || Ext.create('CGP.productattributeversion.store.ProductAttributeVersionStore', {
            autoLoad: false,
            pageSize: 1000,
            params: {
                filter: [{"name": "product._id", "value": "132003294", "type": "number"}]
            }
        });
        me.gridCfg = {
            store: store,
            height: 450,
            width: 550,
            columns: [
                {
                    text: i18n.getKey('id'),
                    width: 100,
                    dataIndex: '_id',
                    isLike: false,
                    sortable: false
                },
                {
                    text: i18n.getKey('status'),
                    dataIndex: 'status',
                    width: 100,
                    sortable: false,
                    renderer: function (value, metadata, record) {
                        if (value == 'DRAFT') {
                            return '<font color="orange" style="font-weight: bold">草稿</font>';
                        } else if (value == 'TEST') {
                            return '<font color="red" style="font-weight: bold">测试</font>';
                        } else if (value == 'RELEASE') {
                            return '<font color="green" style="font-weight: bold">上线</font>';
                        }
                    }
                },
                {
                    text: i18n.getKey('version'),
                    dataIndex: 'version',
                    width: 100,
                    sortable: false,

                },
                {
                    xtype: 'auto_bread_word_column',
                    text: i18n.getKey('remark'),
                    dataIndex: 'remark',
                    flex: 1,
                    sortable: false,

                },
            ],
            bbar: {
                xtype: 'pagingtoolbar',
                store: store
            }
        };
        me.filterCfg = {
            height: 80,
            layout: {
                type: 'column',
                columns: 2
            },
            defaults: {
                width: 250,
            },
            items: [{
                name: '_id',
                xtype: 'numberfield',
                isLike: false,
                hideTrigger: true,
                fieldLabel: i18n.getKey('id'),
                itemId: 'id'
            },
                { //'DRAFT', 'TEST', 'RELEASE'
                    xtype: 'combo',
                    name: 'status',
                    itemId: 'status',
                    fieldLabel: i18n.getKey('status'),
                    valueField: 'value',
                    displayField: 'display',
                    editable: false,
                    store: {
                        fields: ['value', 'display'],
                        data: [
                            {
                                value: 'DRAFT',
                                display: '草稿'
                            },
                            {
                                value: 'TEST',
                                display: '测试'
                            },
                            {
                                value: 'RELEASE',
                                display: '上线'
                            }
                        ],
                    }
                },
                {
                    xtype: 'textfield',
                    name: 'remark',
                    itemId: 'remark',
                    fieldLabel: i18n.getKey('remark'),
                },
                {
                    name: 'product._id',
                    xtype: 'hiddenfield',
                    isLike: false,
                    isNumber: true,
                    fieldLabel: i18n.getKey('productId'),
                    itemId: 'productId',
                    value: me.productId
                }]
        };
        me.callParent();
    }
})