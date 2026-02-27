/**
 * @author xiu
 * @date 2023/4/24
 */
Ext.define('CGP.materialdescriptioninfo.view.WindowProductInfo', {
    extend: "Ext.grid.Panel",
    scroll: 'vertical',
    selType: 'checkboxmodel',
    layout: 'fit',
    border: 0,
    productId: null,
    autoScroll: true,
    features: [
        {
            ftype: 'grouping',
            groupHeaderTpl: [
                i18n.getKey('attributeType') + '：',
                '<span style="color:red;">{name:this.isSku}</span>',
                ' ',
                {
                    isSku: function (name) {
                        console.log(name)
                        if (name === true) {
                            return 'Sku属性'
                        } else {
                            return '非Sku属性'
                        }
                    }
                }
            ]
        }
    ],
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.materialdescriptioninfo.controller.Controller');
        me.store = Ext.create('Ext.data.Store', {
            groupField: 'isSku',
            fields: [
                {
                    name: 'attributeId',
                    type: 'number',
                },
                {
                    name: 'sku',
                    type: 'string',
                },
                {
                    name: 'code',
                    type: 'string',
                },
                {
                    name: 'isSku',
                    type: 'boolean'
                },
                {
                    name: 'name',
                    type: 'string',
                    convert: function (value, record) {
                        var attribute = record.get('attribute')
                        if (attribute) {
                            return attribute.name;
                        }
                    }
                },
                {
                    name: 'attribute',
                    type: 'object',
                },
                {
                    name: 'valueType',
                    type: 'object',
                    convert: function (value, record) {
                        var attribute = record.get('attribute');
                        if (attribute) {
                            return attribute.valueType;
                        }
                    }
                },
                {
                    name: 'selectType',
                    type: 'object',
                    convert: function (value, record) {
                        var attribute = record.get('attribute');
                        if (attribute) {
                            return attribute.selectType;
                        }
                    }
                }
            ],
            pageSize: 1000,
            proxy: {
                type: 'pagingmemory'
            },
            data: controller.getProductSkuAttribute(me.productId)
        });
        me.columns = [
            {
                xtype: 'rownumberer',
                tdCls: 'vertical-middle',
                width: 50,
            },
            {
                text: i18n.getKey('id'),
                dataIndex: 'attributeId',
                flex: 1
            },
            {
                text: i18n.getKey('code'),
                dataIndex: 'code',
                flex: 1
            },
            {
                text: i18n.getKey('name'),
                dataIndex: 'name',
                flex: 1
            },
            {
                text: i18n.getKey('valueType'),
                dataIndex: 'valueType',
                flex: 1
            },
            {
                text: i18n.getKey('selectType'),
                dataIndex: 'selectType',
                flex: 1,
                renderer: function (value) {
                    var map = {
                        NON: '输入型',
                        SINGLE: '单选型',
                        MULTI: '多选型'
                    }
                    return map[value];
                }
            },
        ]
        me.callParent();
    },
})
