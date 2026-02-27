/**
 * Created by nan on 2019/11/8.
 */
Ext.Loader.syncRequire([
    'CGP.common.ModifyTipInfo.DiyRowColumn',
])
Ext.define("CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.SuperSingleMappingGrid", {
    extend: "CGP.common.commoncomp.QueryGrid",
    store: null,
    width: 2400,
    autoScroll: true,
    bodyStyle: 'border-color:silver;',
    header: {
        style: 'background-color:white;',
        color: 'black',
        border: '0 0 0 0'
    },
    viewConfig: {
        enableTextSelection: true,
        stripeRows: true
    },
    filterItem: null,//自定义过滤项
    controller: Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.controller.Controller'),
    initComponent: function () {
        var me = this;
        var store = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.store.SingleWayProductAttributeMappingStore', {});
        var productId = me.productId;
        var skuAttributeStore = me.skuAttributeStore;
        me.filterItem = me.filterItem || [];
        me.gridCfg = {
            store: store,
            tbar: me.gridtbar,
            editAction: false,//是否启用edit的按钮
            deleteAction: false,//是否启用delete的按钮
            showRowNum: false,
            columns: Ext.Array.merge([
                {
                    xtype: 'diy_row_column',
                    width: 60,
                    dataIndex: 'effect'
                },
                {
                    xtype: 'actioncolumn',
                    width: 50,
                    tdCls: 'vertical-middle',
                    items: [
                        {
                            iconCls: 'icon_edit icon_margin',  // Use a URL in the icon config
                            tooltip: 'Edit',
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                var grid = view.ownerCt;
                                grid.ownerCt.controller.editConfig(grid, record, productId, skuAttributeStore);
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
                                        grid.ownerCt.controller.deleteOneWayValueMapping(record, grid);
                                    }
                                }
                            }
                        }
                    ]
                },

                {
                    dataIndex: '_id',
                    tdCls: 'vertical-middle',
                    sortable: false,
                    text: i18n.getKey('id')
                },
                {
                    text: i18n.getKey('operator'),
                    width: 100,
                    xtype: "componentcolumn",
                    renderer: function (value, metadata, record, rowIndex, colIndex, store, gridView) {
                        var grid = gridView.ownerCt;
                        return {
                            xtype: 'button',
                            text: i18n.getKey('options'),
                            ui: 'default-toolbar-small',
                            width: '100%',
                            flex: 1,
                            height: 26,
                            menu: [
                                {
                                    text: '完全复制',
                                    handler: function (btn) {
                                        var grid = gridView.ownerCt;
                                        grid.ownerCt.controller.wholeCopy(record, grid, productId, skuAttributeStore);
                                    }
                                },
                                {
                                    text: '变更复制',
                                    disabled: me.clazz != 'com.qpp.cgp.domain.attributemapping.oneway.ConditionOneWayValueMapping',
                                    handler: function (btn) {
                                        var grid = gridView.ownerCt;
                                        var win = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.PartCopyWin', {
                                            record: record,
                                            grid: grid,
                                            productId: productId,
                                            skuAttributeStore: skuAttributeStore
                                        });
                                        win.show(null, function () {
                                            win.refreshData(record.getData());
                                            win.center();
                                        });
                                    }
                                }
                            ]
                        };
                    }
                },
                {
                    dataIndex: 'attributeMappingDomain',
                    sortable: false,
                    text: i18n.getKey('domain') + i18n.getKey('id'),
                    renderer: function (value) {
                        return value._id;
                    }
                },
                {
                    xtype: 'auto_bread_word_column',
                    dataIndex: 'description',
                    width: 200,
                    sortable: false,
                    text: i18n.getKey('description'),
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';//显示的文本
                        return value;
                    }
                },
                {
                    xtype: 'componentcolumn',
                    text: i18n.getKey('映射触发属性'),
                    width: 250,
                    renderer: function (value, metadata, record) {
                        var grid = this.ownerCt;
                        var skuAttributeStore = grid.skuAttributeStore;
                        var attributePropertyPath = record.get('attributePropertyPath');
                        var multiPropertyPaths = record.get('multiPropertyPaths')
                        if (attributePropertyPath) {
                            var skuAttributeRecord = skuAttributeStore.findRecord('id', attributePropertyPath.skuAttributeId);
                            var obj = {
                                profile: 'profile:' + attributePropertyPath.attributeProfile._id,
                                Sku属性: 'Sku属性:' + skuAttributeRecord.get('displayName') + '(' + attributePropertyPath.skuAttributeId + ')',
                                property: 'property:' + attributePropertyPath.propertyName
                            };
                            return JSCreateListDom(Object.values(obj));
                        } else if (multiPropertyPaths) {
                            var arr = [];
                            multiPropertyPaths.map(function (item) {
                                var attributePropertyPath = item.attributePropertyPath;
                                var skuAttributeRecord = skuAttributeStore.findRecord('id', attributePropertyPath.skuAttributeId);
                                var obj = {
                                    profile: 'profile:' + attributePropertyPath.attributeProfile._id,
                                    Sku属性: 'Sku属性:' + skuAttributeRecord.get('displayName') + '(' + attributePropertyPath.skuAttributeId + ')',
                                    property: 'property:' + attributePropertyPath.propertyName
                                };
                                arr.push(JSCreateListDom(Object.values(obj), 'padding-inline-start: revert;'));
                            });
                            return {
                                xtype: 'atag_displayfield',
                                itemId: 'materialLogic',
                                value: '查看详情',
                                clickHandler: function () {
                                    var win = Ext.create('Ext.window.Window', {
                                        modal: true,
                                        constrain: true,
                                        title: '映射触发属性(多链入口)',
                                        autoScroll: true,
                                        width: 350,
                                        minHeight: 150,
                                        maxHeight: 650,
                                        html: JSCreateListDom(arr, 'list-style-position: inside; list-style-type: decimal;margin: 5px 25px;')
                                    });
                                    win.show();
                                }
                            }
                        }
                    }
                },
                {
                    xtype: 'componentcolumn',
                    dataIndex: 'attributePropertyPath',
                    sortable: false,
                    width: 200,
                    text: i18n.getKey('作为哪条链入口'),
                    renderer: function (value, metadata, record) {
                        var grid = this.ownerCt;
                        var attributePropertyPath = record.get('attributePropertyPath');
                        var multiPropertyPaths = record.get('multiPropertyPaths')
                        if (attributePropertyPath && attributePropertyPath.entryLink) {
                            return attributePropertyPath.entryLink.linkName + '(' + attributePropertyPath.entryLink._id + ')';
                        } else if (multiPropertyPaths) {
                            var arr = [];
                            multiPropertyPaths.map(function (item) {
                                var attributePropertyPath = item.attributePropertyPath;
                                if (attributePropertyPath.entryLink) {
                                    arr.push(attributePropertyPath.entryLink.linkName + '(' + attributePropertyPath.entryLink._id + ')');
                                }
                            });
                            return {
                                xtype: 'atag_displayfield',
                                itemId: 'materialLogic',
                                value: '查看详情',
                                clickHandler: function () {
                                    var win = Ext.create('Ext.window.Window', {
                                        modal: true,
                                        constrain: true,
                                        title: '作为哪条链入口(多链入口)',
                                        autoScroll: true,
                                        width: 350,
                                        minHeight: 150,
                                        maxHeight: 650,
                                        html: JSCreateListDom(arr, 'list-style-position: inside; list-style-type: decimal;margin: 5px 25px;')
                                    });
                                    win.show();
                                }
                            }
                        }
                    }
                },
                {
                    xtype: 'componentcolumn',
                    dataIndex: 'mappingLinks',
                    tdCls: 'vertical-middle',
                    sortable: false,
                    width: 200,
                    maxLineCount: 3,
                    lineNumber: 2,
                    text: i18n.getKey('所属mappingLinks'),
                    renderer: function (value, metadata, record) {
                        var grid = this.ownerCt;
                        var skuAttributeStore = grid.skuAttributeStore;
                        var attributePropertyPath = record.get('attributePropertyPath');
                        var multiPropertyPaths = record.get('multiPropertyPaths')
                        if (attributePropertyPath) {
                            var mappingLinks = record.get('mappingLinks');
                            var data = mappingLinks.map(function (item, index) {
                                return {
                                    title: index,
                                    value: item.linkName + '(' + item._id + ')'
                                }
                            });
                            return {
                                xtype: 'key_value_display_view',
                                width: '100%',
                                rowCount: 2,
                                colCount: 2,
                                itemSelector: 'a',//item的标识选择器
                                initData: data,
                                diyStyle: 'justify-content: flex-start;',
                                getDisplayName: function (data) {
                                    return '<td style="vertical-align: baseline;">' + data.value + '</td>';
                                },
                                gridCfg: {
                                    columns: [
                                        {
                                            xtype: 'rownumberer'
                                        },
                                        {
                                            dataIndex: 'value',
                                            text: i18n.getKey('所属mappingLinks'),
                                            flex: 1
                                        }
                                    ]
                                }
                            }
                        } else if (multiPropertyPaths) {
                            return {
                                xtype: 'atag_displayfield',
                                itemId: 'materialLogic',
                                value: '查看详情',
                                clickHandler: function () {
                                    var data = [];
                                    data = multiPropertyPaths.map(function (item) {
                                        var mappingLinks = item.belongLinks;
                                        var arr = mappingLinks.map(function (item, index) {
                                            return item.linkName + '(' + item._id + ')'
                                        });
                                        return JSCreateListDom(arr, 'padding-inline-start: revert;');
                                    });
                                    var win = Ext.create('Ext.window.Window', {
                                        modal: true,
                                        constrain: true,
                                        title: '所属mappingLinks(多链入口)',
                                        autoScroll: true,
                                        width: 350,
                                        minHeight: 150,
                                        maxHeight: 650,
                                        html: JSCreateListDom(data, 'list-style-position: inside; list-style-type: decimal;margin: 5px 25px;')
                                    });
                                    win.show();
                                }
                            }
                        }
                    }
                },
                {
                    text: '复用信息',
                    dataIndex: 'mappingLinks',
                    renderer: function (value, metadata, record) {
                        var count = value.length;
                        if (count > 1) {
                            var result = '复用次数:' + count;
                            return `<font color="red" >` + result + '</font>';
                        } else {
                            return '<font color="green">未复用</font>';
                        }
                    }
                },
                {
                    dataIndex: 'depends',
                    tdCls: 'vertical-middle',
                    sortable: false,
                    width: 200,
                    xtype: 'uxarraycolumnv2',
                    text: i18n.getKey('依赖的其他映射'),
                    itemId: 'groups',
                    maxLineCount: 3,
                    lineNumber: 2,
                    valueField: '_id',
                    listeners: {
                        afterrender: function () {
                            var me = this;//只能创建完后设置，不然该columns对象的指向有问题id会重复
                            window['showContext_' + me.columnUUId] = me.showContext.bind(me);//把该方法变成全局方法
                            window['showDependDescription_' + me.columnUUId] = function (recordId, dependId) {
                                var grid = this.ownerCt.ownerCt;
                                var store = grid.store;
                                var record = store.findRecord('_id', recordId);
                                var depends = record.get('depends');
                                var depend = null;
                                for (var i = 0; i < depends.length; i++) {
                                    if (depends[i]._id == dependId) {
                                        depend = depends[i];
                                        break;
                                    }
                                }
                                var win = Ext.create('Ext.window.Window', {
                                    modal: true,
                                    constrain: true,
                                    title: i18n.getKey('depend'),
                                    layout: 'fit',
                                    width: 500,
                                    height: 150,
                                    items: [
                                        {
                                            xtype: 'form',
                                            layout: {
                                                type: 'vbox',
                                                align: 'center',
                                                pack: 'center'
                                            },
                                            defaults: {
                                                width: 450
                                            },
                                            items: [
                                                {
                                                    fieldLabel: i18n.getKey('id'),
                                                    xtype: 'textfield',
                                                    readOnly: true,
                                                    value: depend._id
                                                },
                                                {
                                                    fieldLabel: i18n.getKey('description'),
                                                    xtype: 'textfield',
                                                    readOnly: true,
                                                    value: depend.description
                                                }
                                            ]

                                        }
                                    ]
                                });
                                win.show();

                            }.bind(me)
                        }
                    },
                    diyDisplay: function (value, recordId) {
                        var me = this;
                        return new Ext.Template('<a href="#"  style="color: blue;" ' +
                            'onclick="{methodId}({recordId}' + ',{dependId})">' + value._id + '</a>').apply({
                            methodId: 'showDependDescription_' + me.columnUUId,//加dataIndex是因为处理多个不同的Uxarraycolumns
                            recordId: recordId,
                            dependId: value._id
                        });
                    },
                    defaultRenderer: function (v, metadata, record) {
                        var me = this;
                        if (Ext.isEmpty(v)) {
                            return null
                        }
                        var id = record.getId();
                        if (v.length > 0 && Object.prototype.toString.call(v) === '[object Array]') {
                            var returnValue = [];
                            for (var i = 0; i < v.length; i++) {
                                var value1 = null;
                                if ((typeof v[i] == 'object') && v[i].constructor == Object) {
                                    value1 = me.diyDisplay(v[i], id);
                                }
                                if (i / me.lineNumber > 0 && i % me.lineNumber == 0) {
                                    value1 = "<br>" + me.diyDisplay(v[i], id);
                                }
                                returnValue.push(value1);
                                if (!Ext.isEmpty(me.maxLineCount)) {
                                    if (i == me.lineNumber * (me.maxLineCount) - 1 && v.length > me.lineNumber * me.maxLineCount) {
                                        value1 = '<br>' + new Ext.Template('<a href="#"  style="color: blue;" onclick="{methodId}({recordId})">' + 'More...' + '</a>').apply({
                                            methodId: 'showContext_' + me.columnUUId,//加dataIndex是因为处理多个不同的Uxarraycolumns
                                            recordId: id
                                        });
                                        returnValue.push(value1);
                                        break;
                                    }
                                }
                            }
                            return returnValue.join(me.delimiter);
                        } else {
                            var value2 = null;
                            if ((typeof v == 'object') && v.constructor == Object) {
                                if (me.valueField) {
                                    value2 = v[me.valueField];
                                } else if (me.deleteren) {
                                    value2 = me.deleteren(v);
                                } else {
                                    if (v.id != null) value2 = v.id;
                                    else {
                                        Ext.Msg.alert('message', "Didn't define the display field");
                                    }
                                }
                            } else {
                                value2 = v;
                            }
                            return value2;
                        }
                    },
                    showContext: function (id, title) {
                        var grid = this.ownerCt.ownerCt;
                        var store = grid.store;
                        var record = store.findRecord('_id', id);
                        var mappingLinks = record.get('depends');
                        var win = Ext.create('Ext.window.Window', {
                            modal: true,
                            constrain: true,
                            title: i18n.getKey('depend'),
                            layout: 'fit',
                            width: 500,
                            height: 300,
                            items: [
                                {
                                    xtype: 'grid',
                                    columns: [
                                        {
                                            dataIndex: '_id',
                                            menuDisabled: true,
                                            text: i18n.getKey('id'),
                                            renderer: function (value, me, record) {
                                                return value;
                                            }
                                        },
                                        {
                                            dataIndex: 'description',
                                            flex: 1,
                                            menuDisabled: true,
                                            text: i18n.getKey('description'),
                                            renderer: function (value, me, record) {
                                                return value;
                                            }
                                        }
                                    ],
                                    autoScroll: true,
                                    store: Ext.create('Ext.data.Store', {
                                        fields: ['_id', 'description'],
                                        data: mappingLinks
                                    })
                                }
                            ]
                        });
                        win.show();
                    }
                }
            ], me.columns)
        };
        me.filterCfg = {
            header: false,
            border: false,
            items: Ext.Array.merge([
                {
                    fieldLabel: i18n.getKey('id'),
                    xtype: 'textfield',
                    isLike: false,
                    itemId: '_id',
                    name: '_id',
                    listeners: {
                        afterrender: function (comp) {
                            const id = JSGetQueryString('id');
                            comp.setValue(id);
                        }
                    }
                },
                {
                    fieldLabel: i18n.getKey('domain') + i18n.getKey('id'),
                    xtype: 'textfield',
                    isLike: false,
                    itemId: 'domainId',
                    name: 'attributeMappingDomain._id'
                },
                {
                    fieldLabel: i18n.getKey('description'),
                    xtype: 'textfield',
                    itemId: 'description',
                    name: 'description'
                },
                {
                    xtype: 'gridcombo',
                    itemId: 'attributePropertyPath',
                    fieldLabel: i18n.getKey('触发属性'),
                    multiSelect: false,
                    name: 'attributePropertyPath.skuAttributeId',
                    displayField: 'attributeName',
                    valueField: 'id',
                    editable: false,
                    store: Ext.data.StoreManager.lookup('productAttributeStore'),
                    matchFieldWidth: false,
                    gridCfg: {
                        store: Ext.data.StoreManager.lookup('productAttributeStore'),
                        maxHeight: 280,
                        width: 300,
                        columns: [
                            {
                                dataIndex: 'attributeName',
                                flex: 1,
                                text: JSTransformHtml(i18n.getKey('Sku属性名') + '<Sku属性Id>')
                            }
                        ]
                    }
                },
                {
                    xtype: 'multicombobox',
                    fieldLabel: i18n.getKey('被影响属性'),
                    itemId: 'affectedSkuAttributeIds',
                    name: 'affectedSkuAttributeIds',
                    isNumber: true,
                    displayField: 'attributeName',
                    valueField: 'id',
                    editable: false,
                    matchFieldWidth: false,
                    diyGetValue: function () {
                        var me = this;
                        return me.getValue()?.toString();
                    },
                    store: Ext.data.StoreManager.lookup('productAttributeStore'),
                },
                {
                    fieldLabel: i18n.getKey('所属的mappingLink'),
                    xtype: 'combo',
                    isLike: false,
                    editable: false,
                    store: Ext.create('CGP.product.view.mappinglink.store.MappingLinkStore', {
                        params: {
                            filter: Ext.JSON.encode([{
                                name: 'productId',
                                type: 'number',
                                value: productId
                            }])
                        }
                    }),
                    valueField: '_id',
                    displayField: 'linkName',
                    itemId: 'mappingLinks',
                    name: 'mappingLinkIds'
                },
                {
                    fieldLabel: i18n.getKey('productId'),
                    xtype: 'numberfield',
                    itemId: 'productId',
                    name: 'productId',
                    hidden: true,
                    value: productId
                },


            ], me.filterItem)
        };
        me.filterCfg = Ext.merge({
            searchActionHandler: function () {
                me.grid.getStore().loadPage(1);
            },
            itemId: 'filter',
            region: 'north',
            filterParams: me.queryParams,//传入的过滤键值对集合
        }, me.filterCfg);
        me.gridCfg = Ext.merge(me.gridCfg, {
            filter: me.filter,
            itemId: 'grid',
            autoScroll: true,
            region: 'center'
        }, me.gridCfg);
        me.callParent(arguments);
        me.on('afterrender', function () {
            var page = this;
            var productId = me.productId;
            var isLock = JSCheckProductIsLock(productId);
            if (isLock) {
                JSLockConfig(page);
            }


            var mappingId = JSGetQueryString('mappingId');
            var mappingClazz = JSGetQueryString('mappingClazz');
            if (mappingId && mappingClazz) {
                var filter = me.filter;
                var _id = filter.getComponent('_id');
                var clazz = filter.getComponent('clazz').getValue();

                if (mappingClazz == clazz) {
                    _id.setValue(mappingId);
                }
            }
        });
    }
})
