/**
 * Created by admin on 2019/11/21.
 */
Ext.define('CGP.product.view.bothwayattributemapping.view.SkuAttributeSelectWindow', {
    extend: 'Ext.window.Window',
    requires: ['Ext.ux.ui.GridPage'],
    modal: true,
    resizable: true,
    width: 800,
    height: 350,
    layout: 'fit',
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('attribute') + i18n.getKey('select');
        var controller = Ext.create("CGP.product.view.bothwayattributemapping.controller.Controller");
        me.selectAttribute.filterBy(function (item) {
            return !Ext.Array.contains(me.selectedSkuAttr, item.get('id'));
        });
        me.items = [
            {
                xtype: 'grid',
                itemId: 'productSKUAtt',
                border: false,
                autoScroll: true,
                scroll: 'vertical',
                multiSelect: true,
                selModel: Ext.create('Ext.selection.CheckboxModel', {mode: "SIMPLE"}),
                store: me.selectAttribute,
                columnDefaults: {
                    tdCls: 'vertical-middle',
                    autoSizeColumn: true
                },
                listeners: {
                    load: function (store, records) {
                        console.log('aaa');
                        var currSelecteds = me.selectedGrid.getSubmitValue();
                        if (!Ext.isEmpty(currSelecteds)) {
                            me.getComponent('productSKUAtt').getSelectionModel().select(currSelecteds);
                        }
                    }
                },
                columns: [
                    {
                        text: i18n.getKey('id'),
                        width: 120,
                        dataIndex: 'id',
                        itemId: 'id',
                    },
                    {
                        text: i18n.getKey('显示名称'),
                        width: 200,
                        dataIndex: 'displayName',
                        itemId: 'displayName',
                    },
                    {
                        text: i18n.getKey('code'),
                        dataIndex: 'attribute',
                        width: 200,
                        renderer: function (value, metadata, record) {
                            return record.raw.code;
                        }
                    },
                    {
                        text: i18n.getKey('valueType'),
                        dataIndex: 'attribute',
                        width: 100,
                        renderer: function (value, metadata, record) {
                            return value.valueType;
                        }
                    },
                    {
                        text: i18n.getKey('值输入方式'),
                        dataIndex: 'attribute',
                        flex: 1,
                        renderer: function (value, mate, record) {
                            if (value.selectType == 'NON') {
                                return '手动输入';
                            } else if (value.selectType == 'MULTI') {
                                return '多选';
                            } else {
                                return '单选';
                            }
                        }
                    }
                ]
            }
        ];
        me.bbar = ['->',
            {
                xtype: 'button',
                text: i18n.getKey('confirm'),
                iconCls: 'icon_agree',
                handler: function (btn) {
                    var wind = btn.ownerCt.ownerCt, selectedData = [];
                    var selecteds = wind.getComponent('productSKUAtt').getSelectionModel().getSelection();
                    Ext.Array.each(selecteds, function (record) {
                        selectedData.push(record.data);
                        //删除gridfield record
                        me.selectAttribute.remove(record);
                    });
                    if (selectedData.length > 0) {
                        me.selectedGrid.gridConfig.store.loadData(selectedData, true);
                        wind.close();
                    } else {
                        Ext.Msg.alert(i18n.getKey('info'), '没有选择可配置属性')
                    }
                }
            }, {
                xtype: 'button',
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function () {
                    me.close();
                }
            }];
        me.callParent(arguments);
    }
})
