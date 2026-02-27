/**
 * @Description:目前只能在mmu上配置
 * @author nan
 * @date 2023/4/26
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.mbom.view.mrpmaterialrelation.store.MrpMaterialRelationStore',
    'CGP.mmaterialprocess.character.mrpprocessrelationship.store.ManufactureCenterStore'
])
Ext.define('CGP.mmaterialprocess.mbom.view.mrpmaterialrelation.view.ManageMrpMaterialRelationWin', {
    extend: 'Ext.window.Window',
    modal: true,
    constrain: true,
    layout: 'fit',
    materialId: null,
    materialClazz: null,
    initComponent: function () {
        var me = this;
        var manufactureCenterStore = Ext.create('CGP.mmaterialprocess.character.mrpprocessrelationship.store.ManufactureCenterStore', {
            autoLoad: true,
        });
        var store = Ext.create('CGP.mmaterialprocess.mbom.view.mrpmaterialrelation.store.MrpMaterialRelationStore', {
            params: {
                filter: '[{"name":"material._id","value":"' + (me.materialId) + '","type":"string"}]'
            },
        });
        me.title = '物料生产信息配置(物料：' + me.materialId + ')';
        me.items = [
            {
                xtype: 'gridwithcrud',
                width: 650,
                height: 350,
                autoScroll: true,
                resourceName: '物料生产信息配置',
                /**
                 * //删除的具体操作
                 * @param view
                 * @param rowIndex
                 * @param colIndex
                 * @param dom
                 * @param event
                 * @param record
                 */
                deleteHandler: function (view, rowIndex, colIndex, dom, event, record) {
                    var grid = view.ownerCt;
                    Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (selector) {
                        if (selector == 'yes') {
                            var url = mBomApiPath + 'api/eds/mrpMaterialRelationships/' + record.getId();
                            JSAjaxRequest(url, 'DELETE', true, null, null, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('deleteSuccess'));
                                        grid.store.load();
                                    }
                                }
                            }, true)
                        }
                    })
                },
                store: store,
                columns: [
                    {
                        dataIndex: '_id',
                        text: i18n.getKey('id')
                    },
                    {
                        xtype: 'uxarraycolumnv2',
                        dataIndex: 'manufactureCenters',
                        text: i18n.getKey('生产中心'),
                        renderer: function (value, metaData, record) {
                            return value.name;
                        }
                    },
                    {
                        dataIndex: 'mrpMaterialInfo',
                        text: i18n.getKey('Mrp物料名称'),
                        width: 150,
                        renderer: function (value) {
                            return JSAutoWordWrapStr(value.mrpName);
                        }
                    },
                    {
                        dataIndex: 'mrpMaterialInfo',
                        text: i18n.getKey('Mrp物料代码'),
                        width: 150,
                        renderer: function (value) {
                            return JSAutoWordWrapStr(value.mrpCode);
                        }
                    },
                    {
                        dataIndex: 'mrpMaterialInfo',
                        text: i18n.getKey('转化率'),
                        flex: 1,
                        renderer: function (value) {
                            return value.conversionRate;
                        }
                    },
                ],
                winConfig: {
                    saveHandler: function (btn) {
                        var form = btn.ownerCt.ownerCt;
                        var win = form.ownerCt;
                        var record = win.record;
                        var msg = '';
                        if (form.isValid()) {
                            var url = mBomApiPath + 'api/eds/mrpMaterialRelationships';
                            var method = 'POST';
                            var data = form.getValue();
                            if (win.createOrEdit == 'create') {
                                msg = i18n.getKey('新建成功');
                                win.outGrid.store.add(data);
                            } else {
                                url += '/' + record.getId();
                                method = 'PUT';
                                msg = i18n.getKey('修改成功');
                            }
                            JSAjaxRequest(url, method, true, data, msg, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        win.outGrid.store.load();
                                        win.close();
                                    }
                                }
                            }, true)
                        }
                    },
                    formConfig: {
                        items: [
                            {
                                xtype: 'hiddenfield',
                                name: '_id',
                                itemId: '_id',
                            },
                            {
                                xtype: 'hiddenfield',
                                name: 'clazz',
                                itemId: 'clazz',
                                value: 'com.qpp.qris.eds.domain.material.MrpMaterialRelationship'
                            },
                            {
                                xtype: 'hiddenfield',
                                name: 'material',
                                itemId: 'material',
                                materialId: me.materialId,
                                materialClazz: me.materialClazz,
                                diyGetValue: function () {
                                    var me = this;
                                    return {
                                        _id: me.materialId,
                                        clazz: me.materialClazz
                                    }
                                },
                            },
                            {
                                xtype: 'multicombobox',
                                allowBlank: false,
                                editable: false,
                                name: 'manufactureCenters',
                                itemId: 'manufactureCenters',
                                fieldLabel: i18n.getKey('生产中心'),
                                displayField: 'name',
                                valueField: '_id',
                                multiSelect: true,
                                queryMode: 'local',
                                store: manufactureCenterStore,
                                listeners: {
                                    afterrender: function () {
                                        var combo = this;
                                        var win = combo.ownerCt.ownerCt;
                                        var outStore = win.outGrid.store;
                                        var store = combo.store;
                                        var usedIds = [];
                                        var recordId = win?.record?.getId() || '';
                                        store.clearFilter();
                                        outStore.each(function (item) {
                                            if (item.getId() == recordId) {

                                            } else {
                                                var manufactureCenters = item.get('manufactureCenters');
                                                manufactureCenters.map(function (manufactureCenter) {
                                                    usedIds.push(manufactureCenter._id);
                                                });
                                            }
                                        });
                                        store.filter(function (item) {
                                            return !Ext.Array.contains(usedIds, item.getId());
                                        });
                                    }
                                },
                                diySetValue: function (data) {
                                    var me = this;
                                    var ids = [];
                                    if (data) {
                                        data.map(function (item) {
                                            ids.push(item._id);
                                        });
                                    }
                                    me.setValue(ids);
                                },
                                diyGetValue: function () {
                                    var me = this;
                                    var ids = me.getValue();
                                    var arr = [];
                                    ids.map(function (id) {
                                        arr.push({
                                            _id: id,
                                            clazz: "com.qpp.mccs.domain.manufacture.ManufactureCenter"
                                        });
                                    });
                                    return arr;
                                }
                            },
                            {
                                xtype: 'uxfieldcontainer',
                                name: 'mrpMaterialInfo',
                                itemId: 'mrpMaterialInfo',
                                defaults: {
                                    width: '100%'
                                },
                                items: [
                                    {
                                        xtype: 'textfield',
                                        name: 'mrpName',
                                        allowBlank: false,
                                        itemId: 'mrpName',
                                        tipInfo: '在对应生产中心中的Mrp系统物料名称',
                                        fieldLabel: i18n.getKey('Mrp物料名称')
                                    },
                                    {
                                        xtype: 'textfield',
                                        name: 'mrpCode',
                                        itemId: 'mrpCode',
                                        allowBlank: false,
                                        tipInfo: '在对应生产中心中的Mrp系统物料代码',
                                        fieldLabel: i18n.getKey('Mrp物料代码')
                                    },
                                    {
                                        xtype: 'hiddenfield',
                                        name: 'clazz',
                                        itemId: 'clazz',
                                        value: 'com.qpp.qris.eds.domain.material.MrpMaterialInfo'
                                    },
                                    {
                                        xtype: 'hiddenfield',
                                        name: '_id',
                                        itemId: '_id',
                                        allowBlank: true,
                                    },
                                    {
                                        xtype: 'numberfield',
                                        fieldLabel: '转化率(%)',
                                        tipInfo: '转化率',
                                        minValue: 0,
                                        maxValue: 1,
                                        step: 0.01,
                                        allowDecimals: true,
                                        allowBlank: true,
                                        name: 'conversionRate',
                                        itemId: 'conversionRate'
                                    }
                                ]
                            },
                        ]
                    }
                },
            }
        ];
        me.callParent();
    }
})