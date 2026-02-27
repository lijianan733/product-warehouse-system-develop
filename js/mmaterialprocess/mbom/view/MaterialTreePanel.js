Ext.syncRequire(['CGP.mmaterialprocess.mbom.model.Material', 'CGP.mmaterialprocess.mbom.override.Filter']);
Ext.define("CGP.mmaterialprocess.mbom.view.MaterialTreePanel", {
    extend: "Ext.tree.Panel",
    region: 'west',
    mixins: {
        Filter: 'CGP.mmaterialprocess.mbom.override.Filter'
    },
    width: 350,
    collapsible: true,
    useArrows: true,
    viewConfig: {
        stripeRows: true,
        loadMask: true,
        enableTextSelection: true
    },
    autoScroll: true,
    children: null,
    itemId: 'materialTree',
    selModel: {
        selType: 'rowmodel'
    },
    id: 'materialBomTree',
    title: i18n.getKey('produce') + i18n.getKey('material'),
    initComponent: function () {
        var me = this;
        var materialId = me.getQueryString('materialId') || 'root';
        var materialName = me.getQueryString('materialName') || 'root';
        var state = me.getQueryString('state');
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.rootVisible = !(materialId == 'root');
        var store = Ext.create('CGP.mmaterialprocess.mbom.store.Material', {
            rootVisible: !(materialId == 'root'),
            root: {
                _id: materialId,
                name: materialName,
                type: 'MaterialType',
                state: state
            }
        });
        me.store = store;

        me.tbar = {
            layout: {
                type: 'table',
                columns: 4
            },
            items: [
                //当不是在根节点时，没有查询功能，和添加在根目录的按钮
                {
                    xtype: 'trigger',
                    colspan: 2,
                    defaultValue: null,
                    hidden: materialId != 'root',
                    itemId: 'materialCategorySearch',
                    trigger1Cls: 'x-form-clear-trigger',
                    trigger2Cls: 'x-form-search-trigger',
                    checkChangeBuffer: 600,//延迟600毫秒
                    emptyText: '按名称查询物料',
                    listeners: {
                        afterrender: function () {
                            var me = this;
                            Ext.create('Ext.util.KeyNav', me.el, {
                                enter: function () {
                                    me.onTrigger2Click();
                                }, scope: this
                            });
                        }
                    },
                    onTrigger2Click: function () {//按钮操作
                        var me = this;
                        var materialName = me.getValue();
                        if (!Ext.isEmpty(materialName)) {//按钮操作
                            var me = this;
                            var treePanel = me.ownerCt.ownerCt;
                            var store = treePanel.store;
                            store.load();
                        }
                    },
                    onTrigger1Click: function () {//按钮操作
                        var me = this;
                        if (me.isValid()) {
                            var treePanel = me.ownerCt.ownerCt;
                            me.reset();
                            treePanel.searchMaterialId = null;
                            treePanel.store.load();
                        }
                    }
                },
                {
                    xtype: 'trigger',
                    vtype: 'number',
                    colspan: 2,
                    hidden: materialId != 'root',
                    defaultValue: null,
                    itemId: 'materialSearch',
                    trigger1Cls: 'x-form-clear-trigger',
                    trigger2Cls: 'x-form-search-trigger',
                    minLength: 6,
                    checkChangeBuffer: 600,//延迟600毫秒
                    emptyText: '按Id查询物料',
                    /*   listeners: {
                           change: function (field, newValue, oldValue) {
                               var treePanel = field.ownerCt.ownerCt;
                               treePanel.searchMaterialId = newValue;
                           },
                           afterrender: function () {
                               var me = this;
                               Ext.create('Ext.util.KeyNav', me.el, {
                                   enter: function () {
                                       me.onTrigger2Click();
                                   }, scope: this
                               });
                           }
                       },
                       onTrigger1Click: function () {//按钮操作
                           var me = this;
                           var treePanel = me.ownerCt.ownerCt;
                           me.reset();
                           treePanel.store.load();
                       },
                       onTrigger2Click: function () {//按钮操作
                           var me = this;
                           var techId = me.getValue();
                           if (!Ext.isEmpty(techId) && me.isValid()) {//按钮操作
                               var me = this;
                               var treePanel = me.ownerCt.ownerCt;
                               var materialId = me.getValue();
                               var store = treePanel.store;
                               store.load();
                           }
                       },*/
                    onTrigger1Click: function () {//按钮操作
                        var me = this;
                        var treePanel = me.ownerCt.ownerCt;
                        me.reset();
                        treePanel.store.load();
                    },
                    onTrigger2Click: function () {//按钮操作
                        var me = this;
                        if (me.isValid()) {
                            var treePanel = me.ownerCt.ownerCt;
                            treePanel.store.load();
                        }
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('addMaterial'),
                    iconCls: 'icon_create',
                    hidden: materialId != 'root',
                    width: '90%',
                    //hidden:
                    handler: function () {
                        var rootNode = me.getRootNode();
                        controller.selectMaterialType(me, rootNode);
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('deleteMaterial'),
                    iconCls: 'icon_delete',
                    width: '90%',
                    handler: function () {
                        var treeStore = me.getStore();
                        var node = me.getSelectionModel().getSelection()[0];
                        var infoTab = me.ownerCt.getComponent('infoTab');
                        if (node) {
                            var materialId = node.getId();
                            var parentNode = node.parentNode;
                            if (node.get('state') == 'Effective') {
                                Ext.Msg.alert('提示', "该物料正在使用，不能删除！");
                            } else {
                                controller.deleteMaterial(materialId, parentNode, treeStore, node, infoTab);
                            }
                        } else {
                            Ext.Msg.alert('提示', "请选择物料！");
                        }
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('expandAll'),
                    iconCls: 'icon_expandAll',
                    width: '90%',
                    count: 0,
                    handler: function (btn) {
                        var treepanel = btn.ownerCt.ownerCt;
                        if (btn.count % 2 == 0) {
                            treepanel.expandAll();
                            btn.setText(i18n.getKey('collapseAll'));
                            btn.setIconCls('icon_collapseAll');

                        } else {
                            treepanel.collapseAll();
                            btn.setText(i18n.getKey('expandAll'));
                            btn.setIconCls('icon_expandAll');
                        }
                        btn.count++;
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('refresh'),
                    iconCls: 'icon_reset',
                    width: '90%',
                    handler: function (button) {
                        button.setDisabled(true);
                        me.store.load({
                            callback: function () {
                                button.setDisabled(false)
                            }
                        });
                    }
                }
            ]
        };
        me.columns = [
            {
                xtype: 'treecolumn',
                text: i18n.getKey('name'),
                flex: 3,
                dataIndex: 'name',
                //locked: true,
                renderer: function (value, metadata, record) {
                    return record.get("name") + '<' + record.get('_id') + '>';
                }
            },
            {
                text: i18n.getKey('type'),
                flex: 1,
                dataIndex: 'type',
                renderer: function (value, mate, record) {
                    var type;
                    if (value == 'MaterialSpu') {
                        type = '<div style="color: green">' + i18n.getKey('MMU') + '</div>'
                    } else if (value == 'MaterialType') {
                        type = '<div style="color: blue">' + i18n.getKey('MMT') + '</div>'
                    }
                    return type;
                }
            }
        ];
        me.bbar = Ext.create('Ext.PagingToolbar', {//底端的分页栏
            store: store,
            displayInfo: false, // 是否 ? 示， 分 ? 信息
            displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
            emptyMsg: i18n.getKey('noData')
        });
        store.on('load', function (store, node, records) {
            Ext.Array.each(records, function (item) {
                var type = item.get('type');
                if (type == 'MaterialSpu') {
                    item.set('icon', '../mbom/S.png');
                } else {
                    item.set('icon', '../mbom/T.png');
                }
            });
        });
        store.on('beforeload', function (store, operation, options) {
            
            var toolbar = store.ownerTree.getDockedItems('toolbar[dock="top"]')[0];
            var nameSearch = toolbar.getComponent('materialCategorySearch').getValue();
            var idSearch = toolbar.getComponent('materialSearch').getValue();
            if (nameSearch || idSearch) {
                if (operation.id != 'root' && operation.id != '-1') {//烦，'-1'也是根节点的标识，醉了
                    operation.page = 1;
                    operation.start = 0;
                    operation.limit = 50;
                }
                if (idSearch) {
                    store.proxy.url = store.proxy.url.replace(/materials\/.+\/children/, 'materials/' + idSearch + '/children');
                }
                if (nameSearch) {
                    store.proxy.extraParams = {
                        filter: Ext.JSON.encode([
                            {
                                "name": "isQueryChildren", "value": true, "type": "boolean"
                            },
                            {
                                "name": "name", "value": nameSearch, "type": "string"
                            }]
                        )
                    }
                } else {
                    store.proxy.extraParams = {
                        filter: Ext.JSON.encode([{
                            name: 'isQueryChildren',
                            type: 'boolean',
                            value: false
                        }])
                    }
                }

            } else {
                store.proxy.extraParams = {
                    filter: Ext.JSON.encode([])
                }
                store.proxy.url = store.proxy.url.replace(/materials\/.+\/children/, 'materials/' + operation.id + '/children');
            }
        });
        me.listeners = {
            select: function (rowModel, record) {
                var materialId = record.getId();
                var isLeaf;
                var viewport = rowModel.view.ownerCt.ownerCt;
                if (record.isRoot() && !record.hasChildNodes()) {
                    isLeaf = true
                } else {
                    isLeaf = record.get('isLeaf');
                }
                var parentId = record.get('parentId');
                var infoTab = rowModel.view.ownerCt.ownerCt.getComponent('infoTab');
                var treeStore = me.getStore();
                window.selectedMaterialId = materialId;//该属性是用于mbidescision中的valueEx获取到materialId用
                var infoTabReadOnly = viewport.getComponent('infoTabReadOnly');
                if (record.get('state') == 'Ineffective') {//未使用,即在用状态
                    infoTab.show();
                    infoTabReadOnly.hide();
                    controller.refreshData(record, infoTab, isLeaf, parentId);
                } else {
                    infoTabReadOnly.show();
                    infoTab.hide();
                    controller.refreshData(record, infoTabReadOnly, isLeaf, parentId);
                }
            },
            itemcontextmenu: function (view, record, item, index, e, eOpts) {
                var centerPanel = view.ownerCt.ownerCt.getComponent('centerPanel');
                var parentId = record.get('parentId');
                var isLeaf = record.get('isLeaf');
                controller.itemEventMenu(view, record, e, parentId, isLeaf);
            },
            itemexpand: function (node) {
                if (node.childNodes.length > 0) {//展开节点时，更改父节点图标样式
                    //node.getUI().getIconEl().src="../themes/images/default/editor/edit-word-text.png";
                }
                //更改当前节点下的所有子节点的图标
                node.set('icon', '../mbom/T.png');
                //node.set('iconCls','icon_config');
                for (var i = 0, len = node.childNodes.length; i < len; i++) {
                    var curChild = node.childNodes[i];
                    var type = curChild.get('type');
                    var isLeaf = curChild.get('isLeaf');
                    if (type == 'MaterialSpu') {
                        curChild.set('icon', '../mbom/S.png');
                    } else {
                        curChild.set('icon', '../mbom/T.png');
                    }
                }
            },
            afterrender: function (view) {
                var toolbar = view.getDockedItems('toolbar[dock="top"]')[0];
                var nameSearch = toolbar.getComponent('materialCategorySearch');
                var idSearch = toolbar.getComponent('materialSearch');
                view.store.on('beforeload', function (store, operator) {
                    var proxy = store.getProxy();
                    var nameSearchValue = nameSearch.getValue();
                    var idSearchValue = idSearch.getValue();
                    if (nameSearchValue || idSearchValue) {
                        var filter = [];
                        if (nameSearchValue) {
                            filter.push({
                                name: 'name',
                                type: 'string',
                                value: nameSearchValue
                            })
                        }
                        if (idSearchValue) {
                            //处理刷新，和加载下层节点
                            //这里改变url中替换{id}的值
                            operator.id = idSearchValue;
                            if (operator.id == operator.node.getId()) {
                                filter.push({
                                    name: "isQueryChildren",
                                    value: true,
                                    type: "boolean"
                                })
                            } else {
                                filter.push({
                                    name: "isQueryChildren",
                                    value: false,
                                    type: "boolean"
                                })
                            }
                        }
                        store.proxy.extraParams = {
                            filter: Ext.JSON.encode(filter)
                        };
                    } else {
                        store.proxy.extraParams = null
                    }
                })
            }

        };
        me.callParent(arguments);
    },
    getQueryString: function (name) {
        var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
        var r = window.location.search.substr(1).match(reg);
        if (r != null) return unescape(decodeURIComponent(r[2]));
        return null;
    }
})
