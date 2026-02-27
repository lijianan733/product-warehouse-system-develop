/**
 * Created by nan on 2018/4/24.
 * 需要传入配置rawData,title
 *
 */
Ext.define('Ext.ux.window.ShowJsonDataWindow', {
    extend: 'Ext.window.Window',
    alias: 'widget.showjsondatawindow',
    title: null,
    width: 500,
    height: 500,
    maximizable: true,
    layout: 'fit',
    showValue: false,//默认只显示key
    treePanelConfig: null,//自定义的treePanel配置项
    initComponent: function () {
        var me = this;
        var rawData = me.rawData || {};//源数据
        var title = me.title || null;
        var valueString = JSON.stringify(rawData, null, "\t");//格式化的源数据
        var treeData = JSJsonToTree(rawData, me.title);//转换成tree的源数据
        var store = Ext.create('Ext.data.TreeStore', {
            autoLoad: true,
            fields: [
                'text', 'value'
            ],
            proxy: {
                type: 'memory'
            },
            root: {
                expanded: true,
                children: treeData.children
            }
        });
        var tab = Ext.create('Ext.tab.Panel');
        var form = Ext.create('Ext.form.Panel', {
            autoScroll: true,
            title: i18n.getKey('tree格式'),
            items: [
                {
                    xtype: 'fieldset',
                    margin: '10 0 10 0',
                    border: '0 0 0 0 ',
                    layout: 'fit',
                    defaultType: 'displayfield',
                    items: [Ext.create('Ext.tree.Panel', Ext.Object.merge({
                            rootVisible: false,
                            text: 'Simple Tree2',
                            store: store,
                            useArrows: true,
                            layout: 'fit',
                            selModel: Ext.create("Ext.selection.RowModel", {
                                mode: "multi",
                                allowDeselect: true,
                                enableKeyNav: true
                            }),
                            lines: false,
                            viewConfig: {
                                enableTextSelection: true
                            },
                            tbar: [
                                {
                                    xtype: 'button',
                                    text: '全部展开',
                                    handler: function (view) {
                                        view.ownerCt.ownerCt.expandAll()
                                    }
                                },
                                {
                                    xtype: 'button',
                                    text: '全部收缩',
                                    handler: function (view) {
                                        view.ownerCt.ownerCt.collapseAll()
                                    }
                                },
                                '->',
                                {
                                    xtype: 'textfield',
                                    itemId: 'research',
                                    handler: function (view) {
                                        view.ownerCt.ownerCt.collapseAll()
                                    }
                                },
                                {
                                    //该查找只能查找出第一个匹配数据
                                    xtype: 'button',
                                    text: '查找',
                                    handler: function (view) {
                                        var treePanel = view.ownerCt.ownerCt;
                                        var research = view.ownerCt.getComponent('research').getValue().trim();
                                        if (research) {
                                            var store = treePanel.store;
                                            var rootRecord = store.getRootNode();
                                            var selectRecordArray = [];
                                            var selectMode = treePanel.getSelectionModel();
                                            rootRecord.cascadeBy(function (node) {
                                                if (node.get('text').match(research)) {//模糊查找出所有匹配项
                                                    selectRecordArray.push((node))
                                                    treePanel.expandPath(node.getPath());
                                                }
                                            });
                                            selectMode.select(selectRecordArray);
                                        }
                                    }
                                }
                            ],
                            columns: {
                                items: [
                                    {
                                        xtype: 'treecolumn',
                                        text: 'key',
                                        flex: 2,
                                        dataIndex: 'text',
                                        sortable: true
                                    },
                                    {
                                        text: 'value',
                                        flex: 5,
                                        hidden: !me.showValue,
                                        dataIndex: 'value',
                                        sortable: true
                                    }
                                ]
                            }
                        }, me.treePanelConfig)
                    )]
                }
            ]
        });
        var form2 = Ext.create('Ext.form.Panel', {
            title: i18n.getKey('原数据'),
            layout: 'fit',
            items: [
                {
                    xtype: 'textarea',
                    value: valueString,
                    readOnly: true
                }
            ]
        });
        tab.add([form, form2]);
        tab.setActiveTab(form);
        me.items = tab;
        me.callParent(arguments);
    }
})