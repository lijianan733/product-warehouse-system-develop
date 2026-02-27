Ext.syncRequire(['CGP.mmaterialprocess.technologycategory.model.Catalog']);
Ext.define("CGP.mmaterialprocess.technologycategory.view.TreePanel", {
    extend: "Ext.tree.Panel",
    region: 'west',
    width: 400,
    collapsible: true,
    itemId: 'technologyTree',
    id: 'technologyTree',
    config: {
        rootVisible: false,
        useArrows: true,
        viewConfig: {
            stripeRows: true
        }
    },
    autoScroll: true,
    children: null,
    selModel: {
        selType: 'rowmodel'
    },
    viewConfig: {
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
        me.title = i18n.getKey('technology') + i18n.getKey('catalog') + i18n.getKey('view');
        var controller = Ext.create('CGP.mmaterialprocess.technologycategory.controller.Controller');
        var store = Ext.create('CGP.mmaterialprocess.technologycategory.store.Catalog');
        me.store = store;
        store.on('load', function (store, node, records) {
            Ext.Array.each(records, function (item) {
                item.set('icon', path + 'ClientLibs/extjs/resources/themes/images/ux/category.png');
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
                defaultValue: null,
                itemId: 'materialCategorySearch',
                trigger1Cls: 'x-form-clear-trigger',
                trigger2Cls: 'x-form-search-trigger',
                checkChangeBuffer: 600,//延迟600毫秒
                emptyText: '按Id查询类目',
                onTrigger2Click: function () {//按钮操作
                    var me = this;
                    var treePanel = me.ownerCt.ownerCt;
                    var materialId = me.getValue();
                    var store = treePanel.store;
                    if (!Ext.isEmpty(materialId)) {
                        var oldUrl = store.proxy.url;
                        store.proxy.url = store.proxy.url.replace(/[{][a-zA-z]+[}]/, materialId);
                        store.loadPage(1, {
                            params: {
                                filter: '[{"name":"isQueryChildren","value":false,"type":"boolean"},' +
                                    '{"name":"clazz","value":"com.qpp.qris.eds.domain.category.TechCategory","type":"string"}]'
                            }
                        });
                        store.proxy.url = oldUrl;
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
                flex: 3,
                defaultValue: null,
                itemId: 'materialSearch',
                trigger1Cls: 'x-form-clear-trigger',
                trigger2Cls: 'x-form-search-trigger',
                minLength: 6,
                checkChangeBuffer: 600,//延迟600毫秒
                emptyText: '按Id查询工艺',
                listeners: {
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
                    if (!Ext.isEmpty(techId) && me.isValid()) {
                        var treePanel = me.ownerCt.ownerCt;
                        treePanel.searchMaterialId = techId;
                        var oldUrl = store.proxy.url;
                        store.proxy.url = mBomApiPath + 'api/eds/technologies/' + techId + '/categories?page=1&limit=25';
                        store.loadPage(1, {
                            callback: function (records) {
                                store.proxy.url = oldUrl;
                                if (records.length > 0) {
                                    for (var i = 0; i < records.length; i++) {
                                        records[i].set('leaf', true);
                                    }
                                    treePanel.getSelectionModel().select(records[0]);
                                } else {
                                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('查找不到该工艺的分类.'), function () {
                                        store.load();
                                        me.reset();
                                    });
                                }
                            }
                        });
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
                var treeStore = me.getStore();
                var type = record.get('type');
                var view = rowModel.view;
                var treeType = 'categoryTree';
                var searchMaterialId = me.searchMaterialId;
                controller.refreshTechGrid(record, centerPanel, searchMaterialId);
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
                    curChild.set('icon', path + 'ClientLibs/extjs/resources/themes/images/ux/category.png');
                }
            },
            afterrender: function () {
            }
        }
        me.callParent(arguments);

    }
});
