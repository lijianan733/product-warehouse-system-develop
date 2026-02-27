/**
 * Created by nan on 2021/6/18
 * 工序输入物料特征
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.lossrate.view.PathSelectorByMMU',
    'CGP.common.commoncomp.MBomMaterialSelectField'
])
Ext.define('CGP.mmaterialprocess.lossrate.view.process.ProcessMaterialCharacterGrid', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.processmaterialcharactergrid',
    resourceName: i18n.getKey('inputMaterial') + i18n.getKey('attribute'),
    mmuArr: null,
    isValid: function () {
        var me = this;
        var isValid = true;
        return isValid;
    },
    getValue: function () {
        var me = this;
        var result = [];
        for (var i = 0; i < me.store.getCount(); i++) {
            result.push(me.store.getAt(i).getId());
        }
        return {
            clazz: 'com.qpp.qris.eds.domain.loss.MMUPathCharacter',
            optionalMMUIds: result
        };
    },
    setValue: function (data) {
        var me = this;
        me.rawData = data[0];
        if (me.rawData) {
            var mmuIds = me.rawData.optionalMMUIds
            me.mmuArr.splice(0, me.mmuArr.length);
            for (var i = 0; i < mmuIds.length; i++) {
                me.mmuArr.push(mmuIds[i]);
            }
            me.store.load();
        }
    },
    ShowSelectMaterialWin: {},
    initComponent: function () {
        var me = this;
        me.mmuArr = [111];
        me.filter = Ext.create('Ext.ux.filter.Panel', {
            items: [
                {
                    name: 'includeIds',
                    itemId: 'includeIds',
                    isLike: false,
                    xtype: 'textfield',
                    getValue: function () {
                        return '[' + me.mmuArr.toString() + ']'
                    }
                }
            ]
        });
        me.tbar = {
            items: [
                {
                    xtype: 'button',
                    iconCls: 'icon_create',
                    text: i18n.getKey('add'),
                    handler: function (btn) {
                        var outGrid = btn.ownerCt.ownerCt;
                        var win = Ext.create('Ext.window.Window', {
                            modal: true,
                            constrain: true,
                            width: 500,
                            title: i18n.getKey('select') + i18n.getKey('material'),
                            items: [
                                {
                                    xtype: 'errorstrickform',
                                    items: [
                                        {
                                            xtype: 'mbommaterialselectfield',
                                            fieldLabel: i18n.getKey('material') + '(MMU)',
                                            name: 'mmu',
                                            itemId: 'mmu',
                                            multiselect: true,
                                            valueField: '_id',
                                            margin: '5 25 15 25',
                                            vtype: null,
                                            canSelectFolders: false,
                                            isHiddenCheckSelected: false,
                                            selectedRecordsWindowWidth: 500,
                                            treePanelConfig: {
                                                viewConfig: {
                                                    listeners: {
                                                        'beforeselect': function (selectModel, selectedRecord, disSelectedRecord) {
                                                            if (selectedRecord.get('type') == 'MaterialType') {
                                                                console.log('11111111111');
                                                                return false;
                                                            } else {
                                                                console.log('22222222222');
                                                                return true;
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    ]
                                }
                            ],
                            bbar: [
                                '->',
                                {
                                    text: i18n.getKey('ok'),
                                    itemId: 'okBtn',
                                    iconCls: 'icon_agree',
                                    width: 80,
                                    handler: function (btn) {
                                        var win = btn.ownerCt.ownerCt;
                                        var form = win.items.items[0];
                                        if (form.isValid()) {
                                            var mmuArr = form.getComponent('mmu').getSubmitValue();
                                            for (var i = 0; i < mmuArr.length; i++) {
                                                if (outGrid.mmuArr.indexOf(mmuArr[i]) == -1) {
                                                    outGrid.mmuArr.push(mmuArr[i]);
                                                }
                                            }
                                            outGrid.store.load();
                                            win.close();
                                        }
                                    }
                                }, {
                                    text: i18n.getKey('cancel'),
                                    iconCls: 'icon_cancel',
                                    width: 80,
                                    handler: function (btn) {
                                        me.close()
                                    }
                                }
                            ]
                        });
                        win.show();
                    }
                }
            ]
        };
        me.columns = [
            {
                xtype: 'actioncolumn',
                itemId: 'actioncolumn',
                width: 30,
                tdCls: 'vertical-middle',
                sortable: false,
                resizable: false,
                menuDisabled: true,
                items: [
                    {
                        iconCls: 'icon_remove icon_margin',
                        itemId: 'actiondelete',
                        tooltip: i18n.getKey('remove'),
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var grid = view.ownerCt;
                            Ext.Msg.confirm('提示', '确定删除？', callback);

                            function callback(selector) {
                                if (selector === 'yes') {
                                    grid.mmuArr.splice(grid.mmuArr.indexOf(record.getId()), 1);
                                    grid.store.load();
                                }
                            }
                        }
                    }
                ]
            },
            {
                text: i18n.getKey('id'),
                dataIndex: '_id',
                tdCls: 'vertical-middle',
                xtype: 'componentcolumn',
                width: 80,
                itemId: 'id',
            },
            {
                text: i18n.getKey('name'),
                dataIndex: 'name',
                width: 180,
                xtype: 'gridcolumn',
                itemId: 'name',
                tdCls: 'vertical-middle',
                sortable: true,
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return value;
                }
            },
            {
                text: i18n.getKey('unit'),
                dataIndex: 'unit',
                width: 80,
                xtype: 'gridcolumn',
                tdCls: 'vertical-middle',
                itemId: 'unit',
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return value;
                }
            },
            {
                text: i18n.getKey('status'),
                dataIndex: 'state',
                width: 80,
                xtype: 'gridcolumn',
                tdCls: 'vertical-middle',
                itemId: 'state',
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    var stateText = {"Effective": "正在使用", "Ineffective": "未使用"};
                    return stateText[value];
                }
            },
            {
                text: i18n.getKey('isVirtual'),
                dataIndex: 'isVirtual',
                width: 80,
                xtype: 'gridcolumn',
                tdCls: 'vertical-middle',
                itemId: 'isVirtual',
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return i18n.getKey(value);
                }
            },
            {
                text: i18n.getKey('type'),
                dataIndex: 'type',
                xtype: 'gridcolumn',
                width: 80,
                itemId: 'type',
                sortable: false,
                tdCls: 'vertical-middle',
                renderer: function (value, metadata) {
                    var type;
                    if (value == 'MaterialSpu') {
                        type = '<div style="color: green">' + i18n.getKey('MMU') + '</div>'
                    } else if (value == 'MaterialType') {
                        type = '<div style="color: blue">' + i18n.getKey('MMT') + '</div>'
                    }
                    return type;
                }
            },
            {
                text: i18n.getKey('description'),
                dataIndex: 'description',
                flex: 1,
                xtype: 'gridcolumn',
                itemId: 'description',
                tdCls: 'vertical-middle',
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return i18n.getKey(value);
                }
            }
        ];
        me.store = Ext.create('CGP.mmaterialprocess.lossrate.store.MaterialStore', {
            autoLoad: false,
            listeners: {
                'beforeload': function (store) {
                    var p = store.getProxy();
                    p.filter = me.filter;
                }
            },
        });
        me.bbar = {
            xtype: 'pagingtoolbar',
            store: me.store
        };
        me.callParent();
    }
})