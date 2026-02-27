/**
 * Created by nan on 2021/5/26
 */
Ext.Loader.syncRequire([
    'CGP.pagecontentschemav3.view.canvas.model.Canvas',
    'CGP.pagecontentschemav3.view.canvasv2.view.EditCanvasFrom',
])
Ext.define('CGP.pagecontentschemav3.view.canvasv2.view.ManageCanvasGrid', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.manage_canvas_grid',
    title: 'canvas',
    setValue: function (data) {
        var me = this;
        me.store.proxy.data = Ext.clone(data.canvases) || [];
        me.store.load();
    },
    getValue: function () {
        var me = this;
        var result = [];
        result = Ext.clone(me.store.proxy.data);
        console.log(result);
        return {
            canvases: result
        };
    },
    isValid: function () {
        var me = this;
        return true;
    },
    editCanvas: function (record, outTab, canvasGrid) {
        var canvas_edit = outTab.getComponent('canvas_edit');
        outTab.remove(canvas_edit);
        var newPanel = outTab.add({
            xtype: 'edit_canvas_form',
            itemId: 'canvas_edit',
            record: record,
            canvasGrid: canvasGrid,
            outTab: outTab
        });
        outTab.setActiveTab(newPanel);

    },
    initComponent: function () {
        var me = this;
        me.store = Ext.create('Ext.data.Store', {
            model: 'CGP.pagecontentschemav3.view.canvas.model.Canvas',
            proxy: {
                type: 'pagingmemory'
            },
            data: [],
        });
        me.columns = [
            {
                xtype: 'actioncolumn',
                width: 50,
                items: [
                    {
                        iconCls: 'icon_edit icon_margin',
                        itemId: 'actionedit',
                        tooltip: 'Edit',
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var grid = view.ownerCt;
                            var tab = grid.ownerCt;
                            grid.editCanvas(record, tab, grid);
                        }
                    },
                    {
                        iconCls: 'icon_remove icon_margin',
                        tooltip: 'Delete',
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var grid = view.ownerCt;
                            Ext.Msg.confirm('提示', '确定删除？', callback);

                            function callback(id) {
                                if (id === 'yes') {
                                    //当前记录已被选中
                                    grid.store.proxy.data.every(function (item, index, arr) {
                                        if (item._id == record.get('_id')) {
                                            grid.store.proxy.data.splice(index, 1);
                                            return false;
                                        } else {
                                            return true;
                                        }
                                    });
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
            },
            {
                text: i18n.getKey('description'),
                dataIndex: 'description',
                width: 250,
            },
            {
                xtype: 'atagcolumn',
                text: i18n.getKey('containPath'),
                dataIndex: 'containPath',
                getDisplayName: function (value, metadata, record) {
                    metadata.tdAttr = 'data-qtip=' + i18n.getKey('check') + i18n.getKey('containPath');
                    return '<a href="#" style="color: blue" )>' + i18n.getKey('containPath') + '</a>';
                },
                clickHandler: function (value, metadata, record) {
                    JSShowJsonDataV2(value, i18n.getKey('check') + i18n.getKey('containPath'), {})
                }
            },
            {
                xtype: 'atagcolumn',
                text: i18n.getKey('constraints'),
                dataIndex: 'constraints',
                flex: 1,
                getDisplayName: function (value, metadata, record) {
                    metadata.tdAttr = 'data-qtip=' + i18n.getKey('check') + i18n.getKey('constraints');
                    return '<a href="#" style="color: blue" )>' + i18n.getKey('check') + '</a>';
                },
                clickHandler: function (value, metadata, record) {
                    JSShowJsonDataV2({constraints: value}, i18n.getKey('check') + i18n.getKey('constraints'), {})
                }
            },
            {
                xtype: 'atagcolumn',
                text: i18n.getKey('intentions'),
                dataIndex: 'intentions',
                flex: 1,
                getDisplayName: function (value, metadata, record) {
                    metadata.tdAttr = 'data-qtip=' + i18n.getKey('check') + i18n.getKey('intention');
                    return '<a href="#" style="color: blue" )>' + i18n.getKey('check') + '</a>';
                },
                clickHandler: function (value, metadata, record) {
                    JSShowJsonDataV2({intention: value}, i18n.getKey('check') + i18n.getKey('intention'), {})
                }
            }
        ];
        me.tbar = [
            {
                xtype: 'splitbutton',
                text: '添加',
                iconCls: 'icon_add',
                menu: {
                    items: [
                        {
                            text: '卡牌Canvas',
                            handler: function (btn) {
                                var menu = btn.ownerCt;
                                var grid = menu.ownerButton.ownerCt.ownerCt;
                                //使用257782334这个PCS作为模板数据，来创建卡牌一类的PCS
                                JSSetLoading(true, 'load...');
                                setTimeout(function () {
                                    var controller = Ext.create('CGP.pagecontentschemav3.controller.Controller');
                                    var template = controller.getPageContentSchema(257782334);
                                    var canvases = template.canvases;
                                    grid.store.proxy.data = grid.store.proxy.data.concat(canvases);
                                    grid.store.load();
                                    JSSetLoading(false);
                                }, 500);
                            }
                        }
                    ]
                },
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    var tab = grid.ownerCt;
                    grid.editCanvas(null, tab, grid);
                }
            },
        ];
        me.bbar = {
            xtype: "pagingtoolbar",
            store: me.store
        };
        me.callParent();
    }
})