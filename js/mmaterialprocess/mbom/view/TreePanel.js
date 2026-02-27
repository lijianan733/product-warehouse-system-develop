Ext.syncRequire(['CGP.mmaterialprocess.mbom.model.Material', 'CGP.mmaterialprocess.mbom.override.Filter', 'CGP.mmaterialprocess.mbom.override.NodeInterface', 'CGP.mmaterialprocess.mbom.override.Model', 'CGP.mmaterialprocess.mbom.override.TreeStore', 'CGP.mmaterialprocess.mbom.model.MaterialCategory']);
Ext.define("CGP.mmaterialprocess.mbom.view.TreePanel", {
    extend: "Ext.tree.Panel",
    region: 'west',
    mixins: {
        Filter: 'CGP.mmaterialprocess.mbom.override.Filter'
    },
    width: 400,
    collapsible: true,
    config: {
        rootVisible: false,
        useArrows: true,
        viewConfig: {
            stripeRows: true
        }
    },
    autoScroll: true,
    children: null,
    itemId: 'categoryMaterialTree',
    id: 'categoryMaterialTree',
    selModel: {
        selType: 'rowmodel'
    },
    viewConfig: {
        loadMask: true,
        enableTextSelection: true
    },
    initComponent: function () {
        var me = this;
        Ext.apply(Ext.form.field.VTypes, {
            number: function (val, field) {
                return Ext.isNumber(parseInt(val));
            },
            numberText: '请输入正确的id',
            numberMask: /^\d$/
        });
        me.title = i18n.getKey('produce') + i18n.getKey('material') + i18n.getKey('catalog');
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        var store = Ext.create('CGP.mmaterialprocess.mbom.store.MaterialCategory', {
            autoSync: false,
            params: {
                filter: Ext.JSON.encode([
                    {
                        name: 'clazz',
                        type: 'string',
                        value: 'com.qpp.qris.eds.domain.category.MaterialCategory'
                    }
                ])
            }

        });
        me.store = store;
        //me.store.filter('type', 'MaterialSpu', true, false);
        store.on('load', function (store, node, records) {
            Ext.Array.each(records, function (item) {
                item.set('icon', '../mbom/category.png');
            });
        });
        me.tbar = [
            {
                xtype: 'button',
                flex: 2,
                text: i18n.getKey('add') + i18n.getKey('catalog'),
                iconCls: 'icon_create',
                //hidden:
                handler: function () {
                    controller.addCategory(me, null);
                }
            },
            {
                xtype: 'trigger',
                vtype: 'number',
                minLength: 6,
                flex: 3,
                itemId: 'materialCategorySearch',
                trigger1Cls: 'x-form-clear-trigger',
                trigger2Cls: 'x-form-search-trigger',
                checkChangeBuffer: 600,//延迟600毫秒
                emptyText: '按Id查询类目',
                onTrigger1Click: function () {//按钮操作
                    var me = this;
                    var treePanel = me.ownerCt.ownerCt;
                    me.reset();
                    treePanel.store.load();
                },
                onTrigger2Click: function () {//按钮操作
                    var me = this;
                    var treePanel = me.ownerCt.ownerCt;
                    var materialCategoryId = me.getValue();
                    var store = treePanel.store;
                    if (!Ext.isEmpty(materialCategoryId)) {
                        var oldUrl = store.proxy.url;
                        store.proxy.url = store.proxy.url.replace(/[{][a-zA-z]+[}]/, materialCategoryId);
                        store.loadPage(1, {
                            params: {
                                filter: '[{"name":"isQueryChildren","value":false,"type":"boolean"},{"name":"clazz","value":"com.qpp.qris.eds.domain.category.TechCategory","type":"string"}]'
                            }
                        });
                        store.proxy.url = oldUrl;
                    }
                }
            },
            {
                xtype: 'trigger',
                vtype: 'number',
                flex: 3,
                itemId: 'materialSearch',
                trigger1Cls: 'x-form-clear-trigger',
                trigger2Cls: 'x-form-search-trigger',
                minLength: 6,
                checkChangeBuffer: 600,//延迟600毫秒
                emptyText: '按Id查询物料',
                onTrigger1Click: function () {//按钮操作
                    var me = this;
                    var treePanel = me.ownerCt.ownerCt;
                    me.reset();
                    treePanel.store.load();
                    treePanel.searchMaterialId = null;
                },
                onTrigger2Click: function () {//按钮操作
                    var me = this;
                    var materialCategoryId = me.getValue();
                    if (!Ext.isEmpty(materialCategoryId) && me.isValid()) {
                        var treePanel = me.ownerCt.ownerCt;
                        treePanel.searchMaterialId = materialCategoryId;
                        var oldUrl = store.proxy.url;
                        store.proxy.url = mBomApiPath + 'api/eds/materials/' + materialCategoryId + '/categories?page=1&limit=23';
                        store.loadPage(1, {
                            callback: function (records) {
                                store.proxy.url = oldUrl;
                                if (records.length > 0) {
                                    for (var i = 0; i < records.length; i++) {
                                        records[i].set('leaf', true);
                                    }
                                    treePanel.getSelectionModel().select(records[0]);
                                } else {
                                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('查找不到该物料的分类.'), function () {
                                        store.load();
                                        treePanel.searchMaterialId = null;
                                        me.reset();
                                    });
                                }
                            }
                        });
                    }
                },
                listeners: {
                    afterrender: function () {
                        var me = this;
                        var material = JSGetQueryString('materialId');
                        me.setValue(material);
                        if (material) {
                            me.onTrigger2Click();
                        }
                    }
                }
            }
        ];
        me.columns = [
            {
                xtype: 'treecolumn',
                text: i18n.getKey('name'),
                flex: 1,
                dataIndex: 'name',
                //locked: true,
                renderer: function (value, metadata, record) {
                    return record.get("name") + '<font color="green"><' + record.get('_id') + '></font>';
                }
            }
        ];
        me.bbar = Ext.create('Ext.PagingToolbar', {//底端的分页栏
            store: store,
            displayInfo: false, // 是否 ? 示， 分 ? 信息
            displayMsg: false, //?示的分?信息
            emptyMsg: i18n.getKey('noData')
        });
        me.listeners = {
            select: function (rowModel, record, index, eOpts) {
                var isLeaf = record.get('isLeaf');
                var parentId = record.get('parentId');
                var centerPanel = rowModel.view.ownerCt.ownerCt.getComponent('centerPanel');
                var searchMaterialId = me.searchMaterialId;
                controller.refreshMaterialGrid(record, centerPanel, isLeaf, parentId, searchMaterialId);
            },
            itemcontextmenu: function (view, record, item, index, e, eOpts) {
                var centerPanel = view.ownerCt.ownerCt.getComponent('centerPanel');
                var parentId = record.get('parentId');
                var isLeaf = record.get('isLeaf');
                var treeType = 'categoryTree';
                controller.categoryEventMenu(view, record, e, parentId, isLeaf, treeType);
            },
            itemexpand: function (node) {
                for (var i = 0, len = node.childNodes.length; i < len; i++) {
                    var curChild = node.childNodes[i];
                    curChild.set('icon', '../mbom/category.png');
                }
            }
        };
        me.callParent(arguments);

    }
});
