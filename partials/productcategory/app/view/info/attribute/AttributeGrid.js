/**
 * @Description:重构以前的主类目属性管理页面
 * @author nan
 * @date 2023/3/2
 */
Ext.Loader.syncRequire([
    'CGP.attribute.model.Attribute'
])
Ext.define('CGP.productcategory.view.info.attribute.AttributeGrid', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.attribute_grid',
    autoScroll: true,
    header: false,
    categoryId: null,
    selType: 'checkboxmodel',
    includeUrl: adminPath + 'api/productCategories/{0}/attribute',
    otherUrl: adminPath + 'api/productCategories/{0}/exclusiveAttribute/v2',
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('attribute');
        me.features = [{
            ftype: 'grouping',
            groupHeaderTpl: [
                '{name:this.belongToParent}',
                {
                    belongToParent: function (name) {
                        console.log('aaaaaaaaaaaaaa')
                        if (name === true) {
                            return '<span style="color:red;">继承属性</span>';
                        } else {
                            return '<span style="color:green;">自有属性</span>';
                        }
                    }
                }
            ]
        }];
        me.store = Ext.create('CGP.productcategory.store.Attribute', {
            autoLoad: true,
            groupField: 'belongToParent',
            url: me.includeUrl.replace('{0}', me.categoryId)
        });
        me.columns = [
            {
                xtype: 'rownumberer',
                tdCls: 'vertical-middle',
            },
            {
                xtype: 'actioncolumn',
                itemId: 'actioncolumn',
                width: 60,
                items: [
                    {
                        iconCls: 'icon_remove icon_margin',
                        itemId: 'actionremove',
                        tooltip: 'Remove',
                        isDisabled: function (view, rowIndex, colIndex, item, record) {
                            return record.get('belongToParent');
                        },
                        handler: function (view, rowIndex, colIndex) {
                            var store = view.getStore();
                            store.removeAt(rowIndex);
                        }
                    }
                ]
            },
            {
                dataIndex: 'id',
                text: i18n.getKey('id'),
                width: 80,
            },
            {
                text: i18n.getKey('operation'),
                xtype: 'componentcolumn',
                renderer: function (value, metadata, record) {
                    return {
                        xtype: 'button',
                        text: i18n.getKey('setValue'),
                        action: 'setvalue',
                        value: record.get('id')
                    }
                }
            },
            {
                dataIndex: 'name',
                text: i18n.getKey('name'),
                width: 150,
                renderer: function (value, metadata, record) {
                    metadata.tdAttr = 'data-qtip="' + "<div>" + value + "</div>" + '"';
                    return value;
                }
            },
            {
                text: i18n.getKey('code'),
                dataIndex: "code",
                width: 200,
                renderer: function (value, metadata, record) {
                    metadata.tdAttr = 'data-qtip="<div>' + value + '</div>"';
                    return value;
                }
            },
            {
                dataIndex: 'value',
                width: 200,
                text: i18n.getKey('value'),
                renderer: function (value, metadata, record) {
                    var options = record.get('options');
                    if (Ext.isEmpty(options)) {
                        metadata.tdAttr = 'data-qtip="' + "<div>" + value + "</div>" + '"';
                        return value;
                    }
                    if (!Ext.isEmpty(value)) {
                        var optionIds = value.split(',');
                        var value = [];
                        Ext.Array.each(optionIds, function (optionId) {
                            Ext.Array.each(options, function (option) {
                                if ((option.id + '') == optionId) {
                                    value.push(option.name);
                                    return false;
                                }
                            })
                        })
                        metadata.tdAttr = 'data-qtip="' + "<div>" + value.join(',') + "</div>" + '"';
                        return value.join(',');
                    }
                }
            },
            {
                dataIndex: 'showInFrontend',
                text: i18n.getKey('showInFrontend')
            },
            {
                dataIndex: 'useInCategoryNavigation',
                text: i18n.getKey('useInCategoryNavigation')
            },
            {
                dataIndex: 'sortOrder',
                text: i18n.getKey('sortOrder'),
                flex: 1,
            },
        ];
        me.tbar = {
            xtype: 'uxstandardtoolbar',
            disabledButtons: ['export', 'import'],
            hiddenButtons: ['read', 'clear', 'config', 'help'],
            btnCreate: {
                text: '添加',
                handler: function (btn) {
                    var toolbar = btn.ownerCt;
                    var grid = toolbar.ownerCt;
                    var store = new Ext.data.Store({
                        model: 'CGP.attribute.model.Attribute',
                        pageSize: 25,
                        autoLoad: true,
                        sorters: [{
                            property: 'sortOrder',
                            direction: 'ASC'
                        }],
                        proxy: {
                            type: 'uxrest',
                            url: me.otherUrl.replace('{0}', me.categoryId),
                            reader: {
                                type: 'json',
                                root: 'data.content'
                            }
                        },
                    });
                    var win = Ext.create('Ext.window.Window', {
                        layout: 'fit',
                        modal: true,
                        constrain: true,
                        width: 1000,
                        height: 600,
                        outGrid: grid,
                        title: '添加属性',
                        items: [
                            {
                                xtype: 'searchcontainer',
                                itemId: 'searchContainer',
                                filterCfg: {
                                    header: false,
                                    defaults: {
                                        width: 280,
                                        isLike: false
                                    },
                                    items: [
                                        {
                                            xtype: 'numberfield',
                                            name: 'id',
                                            itemId: 'id',
                                            hideTrigger: true,
                                            autoStripChars: true,
                                            allowExponential: false,
                                            allowDecimals: false,
                                            fieldLabel: i18n.getKey('id'),
                                        },
                                        {
                                            name: 'code',
                                            xtype: 'textfield',
                                            fieldLabel: i18n.getKey('code'),
                                            itemId: 'code'
                                        },
                                        {
                                            name: 'name',
                                            xtype: 'textfield',
                                            fieldLabel: i18n.getKey('name'),
                                            itemId: 'name'
                                        },
                                        {
                                            xtype: 'combo',
                                            fieldLabel: i18n.getKey('valueType'),
                                            itemId: 'valueType',
                                            name: 'valueType',
                                            editable: false,
                                            valueField: 'value',
                                            displayField: 'name',
                                            store: {
                                                xtype: 'store',
                                                fields: ['name', 'value'],
                                                data: [
                                                    {name: 'Boolean', value: 'Boolean'},
                                                    {name: 'String', value: 'String'},
                                                    {name: 'Array', value: 'Array'},
                                                    {name: 'Date', value: 'Date'},
                                                    {name: 'Number', value: 'Number'},
                                                    {name: 'YearMonth', value: 'YearMonth'},
                                                    {name: 'Color', value: 'Color'}
                                                ]
                                            }
                                        },
                                        {
                                            name: 'selectType',
                                            xtype: 'combo',
                                            fieldLabel: i18n.getKey('selectType'),
                                            itemId: 'selectType',
                                            valueField: 'value',
                                            editable: false,
                                            displayField: 'name',
                                            store: {
                                                xtype: 'store',
                                                fields: ['name', 'value'],
                                                data: [
                                                    {name: '输入型', value: 'NON'},
                                                    {name: '单选型', value: 'SINGLE'},
                                                    {name: '多选型', value: 'MULTI'}
                                                ]
                                            }
                                        }
                                    ]
                                },
                                gridCfg: {
                                    editAction: false,
                                    deleteAction: false,
                                    store: store,
                                    defaults: {
                                        width: 180
                                    },
                                    columns: [
                                        {
                                            text: i18n.getKey('id'),
                                            width: 100,
                                            dataIndex: 'id',
                                            itemId: 'id',
                                            sortable: true
                                        },
                                        {
                                            text: i18n.getKey('name'),
                                            dataIndex: 'name',
                                            width: 165,
                                            itemId: 'name',
                                            sortable: true
                                        },
                                        {
                                            text: i18n.getKey('code'),
                                            dataIndex: 'code',
                                            width: 100,
                                            itemId: 'code',
                                            sortable: true
                                        },
                                        {
                                            text: i18n.getKey('valueType'),
                                            dataIndex: 'valueType',
                                            width: 120,
                                            itemId: 'valueType',
                                            sortable: true
                                        }, {
                                            text: i18n.getKey('值输入方式'),
                                            dataIndex: 'selectType',
                                            width: 120,
                                            itemId: 'selectType',
                                            sortable: true,
                                            renderer: function (value, mate, record) {
                                                if (value == 'NON') {
                                                    return '手动输入';
                                                } else if (value == 'MULTI') {
                                                    return '多选';
                                                } else {
                                                    return '单选';
                                                }
                                            }
                                        },
                                        {
                                            text: i18n.getKey('options'),
                                            dataIndex: 'options',
                                            flex: 1,
                                            xtype: 'uxarraycolumnv2',
                                            itemId: 'options',
                                            sortable: false,
                                            maxLineCount: 5,
                                            lineNumber: 2,
                                            showContext: function (id, title) {//自定义展示多数据时的方式
                                                var me = this;
                                                var store = window[me.componentUUId + '_store'];
                                                var record = store.findRecord('id', id);
                                                var data = [];
                                                for (var i = 0; i < record.get('options').length; i++) {
                                                    data.push({
                                                        option: record.get('options')[i].name
                                                    });
                                                }
                                                var win = Ext.create('Ext.window.Window', {
                                                    title: i18n.getKey('check') + i18n.getKey('options'),
                                                    height: 250,
                                                    width: 350,
                                                    layout: 'fit',
                                                    model: true,
                                                    items: {
                                                        xtype: 'grid',
                                                        border: false,
                                                        autoScroll: true,
                                                        columns: [
                                                            {
                                                                width: 50,
                                                                sortable: false,
                                                                xtype: 'rownumberer'
                                                            },
                                                            {
                                                                flex: 1,
                                                                text: i18n.getKey('options'),
                                                                dataIndex: 'option',
                                                                sortable: false,
                                                                menuDisabled: true,
                                                                renderer: function (value) {
                                                                    return value;
                                                                }
                                                            }

                                                        ],
                                                        store: Ext.create('Ext.data.Store', {
                                                            fields: [
                                                                {name: 'option', type: 'string'}
                                                            ],
                                                            data: data
                                                        })
                                                    }
                                                }).show();
                                            },
                                            renderer: function (v, record) {
                                                if (record.get('valueType') == 'Color') {
                                                    var colorName = v['name'];
                                                    var color = v['value'];
                                                    var colorBlock = new Ext.Template('<a class=colorpick style="background-color:{color}"></a>').apply({
                                                        color: color
                                                    });
                                                    return colorName + colorBlock;
                                                }
                                                return v['name'];
                                            }
                                        }
                                    ]
                                }
                            }
                        ],
                        bbar: {
                            xtype: 'bottomtoolbar',
                            saveBtnCfg: {
                                handler: function (btn) {
                                    var win = btn.ownerCt.ownerCt;
                                    var searchContainer = win.getComponent('searchContainer');
                                    var selection = searchContainer.grid.getSelectionModel().getSelection();
                                    if (selection.length > 0) {
                                        selection.map(function (item) {
                                            item.set('belongToParent', false);
                                        });
                                        win.outGrid.store.add(selection);
                                        win.close();
                                    }
                                }
                            }
                        }
                    });
                    win.show();
                }
            },
            btnDelete: {
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    var store = grid.getStore();
                    var selection = grid.getSelectionModel().getSelection();
                    store.remove(selection);
                }
            }
        };
        me.callParent();
    },
    refreshData: function (record) {
        var me = this;
        me.categoryId = record.get('id');
        me.store.proxy.url = Ext.String.format(Ext.clone(me.includeUrl), record.get('id'));
        me.store.removeAll();
        me.store.load();
    }
});
