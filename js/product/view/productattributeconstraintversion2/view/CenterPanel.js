/**
 * Created by nan on 2019/11/22.
 */
Ext.Loader.syncRequire(['Ext.ux.data.proxy.PagingMemoryProxy']);
Ext.define('CGP.product.view.productattributeconstraintversion2.view.CenterPanel', {
    extend: 'Ext.form.Panel',
    region: 'center',
    autoScroll: true,
    itemId: 'formWithPanel',
    bodyPadding: 20,
    attributeArray: [],
    recordData: [],
    defaults: {
        width: 350
    },
    productId: null,
    skuAttributeStore: null,
    OptionSkuAttributeStore: null,
    skuAttributeIds: null,
    createOrEdit: 'create',
    controller: Ext.create('CGP.product.view.productattributeconstraintversion2.controller.Controller'),
    initComponent: function () {
        var me = this;
        //定义一个校验，选择的数量必须大于1
        Ext.apply(Ext.form.VTypes, {
            verifyCount: function (value, field) {//验证方法名
                if (field.getValue().length > 1) {
                    return true;
                } else {
                    return false;
                }
            },
            verifyCountText: '关联属性的数量必须大于1'
        });
        me.attributeArray = [];
        me.title = i18n.getKey('create');
        me.tbar = [
            {
                xtype: 'button',
                text: i18n.getKey('save'),
                iconCls: 'icon_save',
                itemId: 'saveButton',
                handler: function (btn) {
                    var form = btn.ownerCt.ownerCt;
                    var leftGrid = form.ownerCt.getComponent('constraintGrid');
                    var data = {};
                    data.clazz = 'com.qpp.cgp.domain.attributeconstraint.multi.MultiAttributeDiscreteValueConstraint';
                    data.productId = form.productId;
                    if (me.isValid()) {
                        var lm = me.setLoading();
                        Ext.Array.each(me.items.items, function (item) {
                            if (item.name == 'items') {
                                data.items = item.getSubmitValue();
                            } else {
                                data[item.getName()] = item.getValue();
                            }
                        });
                        var recordId = form.recordData ? form.recordData._id : null;
                        form.controller.createOrEditProductAttributeConstraint(data, leftGrid, lm, recordId, form.recordData);
                        console.log(data);
                    }
                }
            }
        ];
        Ext.Array.each(me.skuAttributeIds, function (skuAttributeId) {
            var record = me.OptionSkuAttributeStore.findRecord('id', skuAttributeId);
            me.attributeArray.push(record.data);
        });
        var simpsonsStore = Ext.create('Ext.data.Store', {
            autoSync: true,
            fields: [
                {
                    name: 'executeCondition',
                    type: 'object'
                },
                {
                    name: 'rules',//表
                    type: 'array'
                },
                {
                    name: 'isInclude',
                    type: 'boolean'
                }

            ],
            pageSize: 25,
            autoLoad: false,
            proxy: {
                type: "pagingmemory",
                reader: {
                    type: "json"
                }
            }
        });
        me.items = [
            {
                fieldLabel: i18n.getKey('constraintRelatedAttributes'),
                xtype: 'multicombobox',
                editable: false,
                readOnly: true,
                width: 450,
                vtype: 'verifyCount',
                allowBlank: false,
                multiSelect: true,
                fieldStyle: 'background-color:silver',
                value: Ext.isEmpty(me.skuAttributeIds) ? [] : me.skuAttributeIds,
                name: 'inSkuAttributeIds',
                valueField: 'id',
                store: me.OptionSkuAttributeStore,
                displayField: 'displayName',
                itemId: 'skuAttribute'
            },
            {
                name: 'enable',
                xtype: 'checkbox',
                checked: true,
                fieldLabel: i18n.getKey('enable'),
                itemId: 'enable'
            },
            {
                name: 'isInclude',
                xtype: 'checkbox',
                checked: true,
                hidden: true,
                fieldLabel: i18n.getKey('include'),
                itemId: 'isInclude'
            },
            {
                name: 'description',
                width: 450,
                xtype: 'textfield',
                fieldLabel: i18n.getKey('description'),
                itemId: 'description'
            },
            {
                xtype: 'gridfield',
                name: 'items',
                itemId: 'items',
                allowBlank: false,
                msgTarget: 'under',
                fieldLabel: i18n.getKey('规则列表'),
                width: 600,
                height: 230,
                valueSource: 'storeProxy',//’storeData‘,'',规定使用getSubmitValue时，从store.items还是从store.proxy.data中获取数据
                gridConfig: {
                    viewConfig: {
                        enableTextSelection: true
                    },
                    height: 500,
                    model: 'grid',//标记是用tree来新建，还是用grid来新建
                    renderTo: me.itemsID,
                    autoScroll: true,
                    width: 700,
                    dockedItems: [
                        {
                            xtype: 'pagingtoolbar',
                            store: simpsonsStore, // same store GridPanel is using
                            pageSize: 25,
                            dock: 'bottom',
                            displayInfo: true
                        }
                    ],
                    store: simpsonsStore,
                    columns: [
                        {
                            xtype: 'actioncolumn',
                            tdCls: 'vertical-middle',
                            itemId: 'actioncolumn',
                            width: 60,
                            sortable: false,
                            resizable: false,
                            menuDisabled: true,
                            items: [
                                {
                                    iconCls: 'icon_edit icon_margin',
                                    itemId: 'actionedit',
                                    tooltip: 'Edit',
                                    handler: function (view, rowIndex, colIndex, icon, event, record) {
                                        var grid = view.ownerCt;
                                        var gridField = grid.gridField;
                                        var skuAttribute = gridField.ownerCt.getComponent('skuAttribute');
                                        var OptionSkuAttributeStore = gridField.ownerCt.OptionSkuAttributeStore;
                                        if (grid.model == 'grid') {
                                            var win = Ext.create('CGP.product.view.productattributeconstraintversion2.view.CreateOrEditConstraintRuleListDataWindow', {
                                                grid: grid,
                                                record: record,
                                                createOrEdit: 'edit',
                                                selectedSkuAttributeIds: skuAttribute.getValue(),
                                                skuAttributeStore: OptionSkuAttributeStore,
                                                productId: me.productId
                                            });
                                        } else {
                                            var win = Ext.create('CGP.product.view.productattributeconstraintversion2.view.CreateOrEditConstraintRuleDecisionTreeDataWindow', {
                                                grid: grid,
                                                selectedSkuAttributeIds: skuAttribute.getValue(),
                                                record: record,
                                                createOrEdit: 'edit',
                                                skuAttributeStore: OptionSkuAttributeStore,
                                                productId: me.productId
                                            });
                                        }

                                        win.show();
                                        win.refreshData(record.getData());
                                    }
                                },
                                {
                                    iconCls: 'icon_remove icon_margin',
                                    itemId: 'actionremove',
                                    tooltip: 'Remove',
                                    handler: function (view, rowIndex, colIndex) {
                                        var store = view.getStore();
                                        store.proxy.data.splice(rowIndex, 1);
                                        store.load();
                                    }
                                }

                            ]
                        },
                        {
                            text: i18n.getKey('status'),
                            dataIndex: 'isInclude',
                            tdCls: 'vertical-middle',
                            flex: 1,
                            renderer: function (value, metadata, record) {
                                if (value == true) {
                                    return '启用以下属性组合';
                                } else {
                                    return '禁止以下属性组合'
                                }
                            }
                        },
                        {
                            text: i18n.getKey('condition'),
                            dataIndex: 'executeCondition',
                            tdCls: 'vertical-middle',
                            flex: 1,
                            xtype: 'componentcolumn',
                            renderer: function (value, metadata, record, rowIndex, colIndex, store, gridView) {
                                metadata.tdAttr = 'data-qtip="查看条件"';
                                var grid = gridView.ownerCt;
                                var gridField = grid.gridField;
                                var skuAttributeStore = gridField.ownerCt.skuAttributeStore;
                                return {
                                    xtype: 'displayfield',
                                    value: '<a href="#")>查看条件</a>',
                                    listeners: {
                                        render: function (display) {
                                            var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                                            ela.on("click", function () {
                                                me.controller.checkConditionV2(value, skuAttributeStore, me.productId);
                                            });
                                        }
                                    }
                                };
                            }
                        },
                        {
                            text: i18n.getKey('属性组合'),
                            tdCls: 'vertical-middle',
                            dataIndex: 'rules',
                            flex: 1,
                            xtype: 'componentcolumn',
                            renderer: function (value, metadata, record, rowIndex, colIndex, store, gridView) {
                                console.log(value);
                                var isInclude = record.get('isInclude');
                                if (gridView.ownerCt.model == 'grid') {
                                    metadata.tdAttr = 'data-qtip="查看组合"';
                                    var grid = gridView.ownerCt;
                                    var gridField = grid.gridField;
                                    var skuAttribute = gridField.ownerCt.getComponent('skuAttribute');
                                    var OptionSkuAttributeStore = gridField.ownerCt.OptionSkuAttributeStore;
                                    return {
                                        xtype: 'displayfield',
                                        value: '<a href="#")>查看组合</a>',
                                        listeners: {
                                            render: function (display) {
                                                var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                                var ela = Ext.fly(a); //获取到a元素的element封装对象
                                                ela.on("click", function () {
                                                    me.controller.checkAttributeRuleGrid(value, OptionSkuAttributeStore, skuAttribute.getValue());
                                                });
                                            }
                                        }
                                    };
                                } else {
                                    metadata.tdAttr = 'data-qtip="查看决策树"';
                                    var grid = gridView.ownerCt;
                                    var gridField = grid.gridField;
                                    var skuAttribute = gridField.ownerCt.getComponent('skuAttribute');
                                    var OptionSkuAttributeStore = gridField.ownerCt.OptionSkuAttributeStore;
                                    return {
                                        xtype: 'displayfield',
                                        value: '<a href="#")>查看决策树</a>',
                                        listeners: {
                                            render: function (display) {
                                                var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                                var ela = Ext.fly(a); //获取到a元素的element封装对象
                                                ela.on("click", function () {
                                                    me.controller.checkAttributeRuleTree(value, isInclude);
                                                });
                                            }
                                        }
                                    };
                                }
                            }
                        }
                    ],
                    tbar: [
                        {
                            text: i18n.getKey('create'),
                            iconCls: 'icon_create',
                            menu: [
                                {
                                    text: '列表',
                                    handler: function () {
                                        var grid = this.ownerCt.ownerButton.ownerCt.ownerCt;
                                        var gridField = grid.gridField;
                                        var skuAttribute = gridField.ownerCt.getComponent('skuAttribute');
                                        var OptionSkuAttributeStore = gridField.ownerCt.OptionSkuAttributeStore;
                                        if (skuAttribute.getValue().length > 1) {
                                            console.log(grid);
                                            var win = Ext.create('CGP.product.view.productattributeconstraintversion2.view.CreateOrEditConstraintRuleListDataWindow', {
                                                grid: grid,
                                                selectedSkuAttributeIds: skuAttribute.getValue(),
                                                record: null,
                                                createOrEdit: 'create',
                                                skuAttributeStore: OptionSkuAttributeStore,
                                                productId: me.productId
                                            });
                                            win.show();
                                        } else if (skuAttribute.getValue().length == 1) {
                                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('关联属性数量必须大于1'));
                                        } else {
                                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('请先选择关联属性'));

                                        }
                                    }
                                },
                                {
                                    text: '决策树',
                                    handler: function () {
                                        var grid = this.ownerCt.ownerButton.ownerCt.ownerCt;
                                        var gridField = grid.gridField;
                                        var skuAttribute = gridField.ownerCt.getComponent('skuAttribute');
                                        var OptionSkuAttributeStore = gridField.ownerCt.OptionSkuAttributeStore;
                                        if (skuAttribute.getValue().length > 1) {
                                            var win = Ext.create('CGP.product.view.productattributeconstraintversion2.view.CreateOrEditConstraintRuleDecisionTreeDataWindow', {
                                                grid: grid,
                                                selectedSkuAttributeIds: skuAttribute.getValue(),
                                                record: null,
                                                createOrEdit: 'create',
                                                skuAttributeStore: OptionSkuAttributeStore,
                                                productId: me.productId
                                            });
                                            win.show();
                                        } else if (skuAttribute.getValue().length == 1) {
                                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('关联属性数量必须大于1'));
                                        } else {
                                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('请先选择关联属性'));
                                        }
                                    }
                                }
                            ],
                        }
                    ],
                    listeners: {
                        afterrender: function (grid) {
                            grid.store.on('datachanged', function (store) {
                                var skuAttribute = grid.gridField.ownerCt.getComponent('skuAttribute');
                                if (store.getCount() == 0) {
                                    skuAttribute.setReadOnly(false);
                                    skuAttribute.setFieldStyle('background-color:white');
                                } else {
                                    skuAttribute.setReadOnly(true);
                                    skuAttribute.setFieldStyle('background-color:silver');
                                }
                            })
                        }
                    }
                }
            }
        ];
        me.listeners = {
            afterrender: function () {
                me.setDisabled(true);
            }
        };
        me.callParent(arguments);
    },
    refreshData: function (data) {
        var me = this;
        if (data) {
            me.setTitle('编辑多属性约束(' + data._id + ')');
            var skuAttribute = me.getComponent('skuAttribute');
            skuAttribute.setReadOnly(true);
            me.createOrEdit = 'edit';
            var skuAttributeStore = me.skuAttributeStore;
            skuAttribute.setFieldStyle('background-color:silver');
            me.inSkuAttributeIds = data.inSkuAttributeIds;
            me.attributeArray = [];
            me.recordData = data;
            for (var i = 0; i < data.items.length; i++) {
                var item = data.items[i];
                var executeAttributeInput = item.executeCondition.executeAttributeInput;
                if (executeAttributeInput) {
                    if(executeAttributeInput.operation)
                    var operations = executeAttributeInput.operation.operations;
                    for (var j = 0; j < operations.length; j++) {
                        var operator = operations[j].operator;
                        if (Ext.Array.contains(['[min,max]', '[min,max)', '(min,max)', '(min,max]'], operator)) {//区间类型
                            var skuAttributeData = skuAttributeStore.findRecord('id', operations[j].midValue.skuAttributeId).getData();
                            operations[j].midValue.skuAttribute = skuAttributeData;
                        } else {//普通比较类型
                            var skuAttributeData = skuAttributeStore.findRecord('id', operations[j].operations[0].skuAttributeId).getData();
                            operations[j].operations[0].skuAttribute = skuAttributeData;
                        }
                    }
                }
            }
            Ext.Array.each(me.items.items, function (item) {
                if (item.name == 'items') {
                    item.getGrid().getStore().getProxy().data = data.items;
                    item.getGrid().getStore().load();
                    if (data.items[0]) {
                        if (data.items[0].rules[0].clazz != "com.qpp.cgp.domain.attributeconstraint.multi.rule.DecisionTreeData") {
                            item.getGrid().model = 'grid';
                        } else {
                            item.getGrid().model = 'tree';
                        }
                    }
                } else {
                    item.setValue(data[item.name]);
                }
            });
            console.log(data);

        } else {
            me.createOrEdit = 'create';
            me.recordData = null;
            var skuAttribute = me.getComponent('skuAttribute');
            skuAttribute.setReadOnly(false);
            skuAttribute.setFieldStyle('background-color:white');
            Ext.Array.each(me.items.items, function (item) {
                item.reset();
                item.clearInvalid();
            })
        }
    }
});
