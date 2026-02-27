/**
 * @author nan
 * @date 2025/8/18
 * @description TODO
 */
Ext.Loader.syncRequire([
    'CGP.common.field.MultiLanguageField',
    'CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.QTYRuleGrid',
    'CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.TargetSelector',
    'CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.CreatePcDynamicSelectorComp'
]);
Ext.define('CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.InfoForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    treePanel: null,
    record: null,
    treeNode: null,//树中的节点
    createOrEdit: 'create',
    isValidForItems: true,
    controller: Ext.create('CGP.product.view.productconfig.productviewconfig.view.navigationV4.controller.Controller'),
    //title: false,
    //header: false,
    mask: null,
    bodyPadding: 20,
    defaults: {
        width: 450,
    },
    itemId: 'infoForm',
    listeners: {},
    navigationId: null,
    region: 'center',
    productViewConfigId: null,
    productBomConfigId: null,
    initComponent: function () {
        var me = this;
        me.items = [];
        var navigationStore = Ext.create('CGP.product.view.productconfig.productviewconfig.view.navigationV4.store.NavigationStore', {
            navigationId: me.navigationId,
            root: {
                id: 0,
                name: 'root'
            },
            listeners: {
                load: function (store, node, records) {
                    Ext.Array.each(records, function (item) {
                        var type = item.get('clazz');
                        var typeSubStr = type.split('.').pop();
                        if (type.split('.').pop() == 'FixedNavItemDto' || type.split('.').pop() == 'DynamicNavItemDTO' || typeSubStr == 'CalendarNavItemDTO') {
                            item.set('icon', path + 'ClientLibs/extjs/resources/themes/images/ux/node.png');
                        } else {
                            item.set('icon', path + 'ClientLibs/extjs/resources/themes/images/ux/category.png');
                        }
                    });
                }
            }
        });
        me.navigationStore = navigationStore;
        me.tbar = [{
            xtype: 'button',
            text: '<font color="red">' + i18n.getKey('save') + '</font>',
            iconCls: 'icon_save',
            disabled: true,
            itemId: 'btnSave',
            handler: function () {
                //me.controller.updateNode();
                if (me.isValid()) {
                    var data = me.getValue();
                    data.id = me.data.id;
                    console.log(data);
                    var treeStore = me.tree.getStore();
                    //var parentNode = me.record.parentNode;
                    me.controller.updateNode(me.record, me, treeStore, JSGetQueryString('navigationId'), me.data.id, data);
                }
            }
        }];
        me.callParent(arguments);
    },
    refreshData: function (data, record, tree) {
        var me = this;
        var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
        var isLock = false;//builderConfigTab.isLock;
        me.down('toolbar').getComponent('btnSave').setDisabled(false || isLock);
        var type = data.type;
        me.record = record;
        me.tree = tree;
        me.data = data;
        me.removeAll();
        if (!me.componentInit)
            me.addItem(data, record, tree);
        //me.setTitle(i18n.getKey('material') + ':' + data.name);
        me.setValue(data);
    },
    addItem: function (data, record, tree) {
        var me = this;
        /*var saveButton = me.child("toolbar").getComponent("btnSave");
         saveButton.setDisabled(false);*/
        var contextTemplate = {
            setExpressionValueWindowConfig: {
                validExpressionContainerConfig: {
                    showJsonDataWindowConfig: {
                        treePanelConfig: {
                            columns: {
                                items: [
                                    {
                                        xtype: 'treecolumn',
                                        text: 'key',
                                        flex: 1,
                                        dataIndex: 'text',
                                        sortable: true
                                    },
                                    {
                                        text: 'value',
                                        flex: 1,
                                        dataIndex: 'value',
                                        sortable: true
                                    }
                                ]
                            }
                        }
                    }
                }
            },
            uxTextareaContextData: {
                context: {
                    'index': '可变尺寸导航项的位置',
                    '产品属性Id(A)': '属性值',
                    '产品属性Id(B)': '属性值',
                    "产品属性Id(C)": {
                        'length': '属性值',
                        'width': '属性值'
                    },
                    "产品属性Id(D)": [
                        '属性值1', '属性值2'
                    ]
                }
            }
        };
        var description = {
            xtype: 'textarea',
            fieldLabel: i18n.getKey('description'),
            name: 'description',
            itemId: 'description'
        };
        var clazz = {
            xtype: 'textfield',
            hidden: true,
            name: 'clazz',
            itemId: 'clazz'
        };
        var index = {
            xtype: 'numberfield',
            fieldLabel: i18n.getKey('index'),
            name: 'index',
            itemId: 'index',
            minValue: 0
        };

        var displayNameKey = {
            xtype: 'multilanguagefield',
            fieldLabel: i18n.getKey('displayNameKey'),
            name: 'displayNameKey',
            itemId: 'displayNameKey',
        };

        var navItemIndexExpression = Ext.Object.merge({
            xtype: 'expressionfield',
            tipInfo: '获取导航排序' +
                '<br>返回数据为数组格式',
            width: 450,
            defaultResultType: 'Array',
            expressionConfig: {
                value: function expression(args) {
                    var context = args;
                    var arr = [];
                    for (var i = 0; i < args.context["qty"]; i++) {
                        arr.push(i);
                    }
                    return arr;
                }.toString(),
                contentAttributeStore: Ext.data.StoreManager.get('contentAttributeStore'),
            },
            name: 'navItemIndexExpression',
            autoFitErrors: true,
            itemId: 'navItemIndexExpression',
            combineErrors: true,
            isFormField: true,
            allowBlank: true,
            fieldLabel: i18n.getKey('导航项排序'),
            value: {
                clazz: "com.qpp.cgp.expression.Expression",
                expression: function expression(args) {
                    var context = args;
                    var arr = [];
                    for (var i = 0; i < args.context["qty"]; i++) {
                        arr.push(i);
                    }
                    return arr;
                }.toString(),
                expressionEngine: "JavaScript",
                resultType: "Array",
            }
        }, contextTemplate);

        var displayNameKeysExpression = Ext.Object.merge({
            xtype: 'expressionfield',
            tipInfo: '导航项显示时需要用到的多语言文本信息的key,程序会根据该项的key和页面语言来获取对应的文本信息' +
                '<br>返回数据为数组格式',
            width: 450,
            allowBlank: true,
            expressionConfig: {
                value: function expression(args) {
                    var qty = args.context.qty;
                    var arr = [];
                    for (var i = 0; i < qty; i++) {
                        arr.push('page');
                    }
                    return arr;
                }.toString(),
                contentAttributeStore: Ext.data.StoreManager.get('contentAttributeStore'),
            },
            name: 'displayNameKeysExpression',
            autoFitErrors: true,
            itemId: 'displayNameKeysExpression',
            combineErrors: true,
            fieldLabel: i18n.getKey('导航项多语言key'),
            defaultResultType: 'Array',
            /*
                        value: {
                            clazz: "com.qpp.cgp.expression.Expression",
                            expression: function expression(args) {
                                var context = args;
                                var arr = ['Heart', 'Heart', 'Heart']
                                return arr;
                            }.toString(),
                            expressionEngine: "JavaScript",
                            resultType: "Array",
                        }
            */
        }, contextTemplate);

        var displayNameExpression = Ext.Object.merge({
            xtype: 'expressionfield',
            tipInfo: '通过导航项多语言key，程序获取到对应语言需要显示的文本信息.' +
                '<br>然后在这里,可以再进一步对显示的文本信息进行编辑.' +
                '<br>如果没配置该项，则不进行修改，原样返回多语言key对应的文本' +
                '<br>如:导航多语言key获取到对应中文的文本为page,该配置可以最终显示的数据改为page_1' +
                '<br>返回数据为数组格式',
            width: 450,
            expressionConfig: {
                value: function expression(args) {
                    var keys = args.context.value;
                    var qty = args.context.qty;
                    var arr = [];
                    for (var i = 0; i < qty; i++) {
                        arr.push(keys[i] + '_' + i);

                    }
                    return arr;
                }.toString(),
                contentAttributeStore: Ext.data.StoreManager.get('contentAttributeStore'),
            },
            name: 'displayNameExpression',
            autoFitErrors: true,
            itemId: 'displayNameExpression',
            combineErrors: true,
            allowBlank: false,
            defaultResultType: 'Array',
            fieldLabel: i18n.getKey('导航项显示名'),
            /*
                        value: {
                            clazz: "com.qpp.cgp.expression.Expression",
                            expression: function expression(args) {
                                var context = args;
                                var arr = ['nameKey1', 'nameKey2', 'nameKey3']
                                return arr;
                            }.toString(),
                            expressionEngine: "JavaScript",
                            resultType: "Array",
                        }
            */
        }, contextTemplate);

        var imagePathExpression = Ext.Object.merge({
            xtype: 'expressionfield',
            tipInfo: '获取导航图片路径;当对应builderView的导航组件支持显示图片时' +
                '<br>该项获取的图片就回显示到相应位置上;' +
                '<br>返回数据为数组格式',
            width: 450,
            defaultResultType: 'Array',
            expressionConfig: {
                value: function expression(args) {
                    var context = args;
                    var arr = ['e167460ea9f43be8983608f754bb869a.svg', '8bc60d2763c2c40c4f96794e43a1aa77.svg',
                        'e167460ea9f43be8983608f754bb869a.svg', '8bc60d2763c2c40c4f96794e43a1aa77.svg',
                        'e167460ea9f43be8983608f754bb869a.svg', '8bc60d2763c2c40c4f96794e43a1aa77.svg'];
                    return arr;
                }.toString(),
                contentAttributeStore: Ext.data.StoreManager.get('contentAttributeStore'),
            },
            name: 'imagePathExpression',
            autoFitErrors: true,
            allowBlank: true,
            itemId: 'imagePathExpression',
            combineErrors: true,
            fieldLabel: '导航项图片'
        }, contextTemplate);

        var previewItem = {
            name: 'previewItem',
            xtype: 'uxtreecombo',
            hideTopBar: true,
            fieldLabel: i18n.getKey('previewItem'),
            store: me.navigationStore,
            forceSelection: false,
            displayField: 'id',
            valueField: 'id',
            haveReset: true,
            multiselect: false,
            editable: false,
            rootVisible: false,
            matchFieldWidth: false,
            data: null,//一个记录数据的字段
            defaultColumnConfig: {
                renderer: function (value, metadata, record) {
                    var name = !Ext.isEmpty(record.get("description")) ? record.get("description") : record.get("displayNameKey");
                    return name + '<' + record.get('id') + '>' + '[' + record.get('clazz').split('.').pop() + ']';
                }
            },
            diyGetValue: function () {
                var me = this;
                var value = me.getValue();
                if (value) {
                    return {
                        clazz: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.ReferenceNavItem',
                        referenceId: value,
                        id: me.data ? me.data.id : JSGetCommonKey(false)
                    }
                } else {
                    return null;
                }
            },
            diySetValue: function (data) {
                var me = this;
                me.data = data;
                if (data) {
                    me.setValue(data.referenceId + '');
                }
            },
            listeners: {
                afterrender: function (treeCombo) {
                    treeCombo.tree.expandAll();
                }
            },
            treePanelConfig: {
                width: 450,
                listeners: {
                    beforeselect: function (selectModel, record) {
                        var infoTab = this.ownerTreeCombo.ownerCt;
                        var recordId = infoTab.data ? infoTab.data.id : '';
                        //不能选择自己这个节点且非FixedNavItemConfig和DynamicNavItemConfig
                        if ((record.get('clazz') == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavItemDTO' ||
                                record.get('clazz') == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavItemDTO') &&
                            record.getId() != recordId
                        ) {
                            return true;
                        } else {
                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('不允许选择当前节点和非NavItemDto节点'));
                            return false;
                        }
                    }
                },
                tbar: [
                    {
                        xtype: 'button',
                        text: i18n.getKey('expandAll'),
                        iconCls: 'icon_expandAll',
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
                        iconCls: 'icon_refresh',
                        handler: function (btn) {
                            var tree = btn.ownerCt.ownerCt;
                            tree.store.load();
                        }
                    }
                ],
            }
        };

        var targetSelector2 = {
            name: 'targetSelector',
            xtype: 'target_selector',
            margin: '5 25 5 0',
            itemId: 'targetSelector',
            contextTemplate: contextTemplate,
            productViewConfigId: me.productViewConfigId,
            productBomConfigId: me.productBomConfigId,
            controller: me.controller,
        };

        var showWhenPreview = {
            xtype: 'combo',
            name: 'showWhenPreview',
            fieldLabel: i18n.getKey('showWhen Preview'),
            itemId: 'showWhenPreview',
            valueField: 'value',
            displayField: 'display',
            allowBlank: true,
            editable: false,
            haveReset: true,
            store: Ext.create('Ext.data.Store', {
                fields: ['value', 'display'],
                data: [
                    {
                        value: true,
                        display: 'true'
                    },
                    {
                        value: false,
                        display: 'false'
                    }
                ]
            })
        };

        var imagePath = {
            xtype: 'fileuploadv2',
            width: 450,
            fieldLabel: i18n.getKey('image') + i18n.getKey('path'),
            allowBlank: true,
            name: 'imagePath',
            itemId: 'imagePath',
            valueUrlType: 'part',
            filePathCfg: {
                xtype: 'treecombo',
                height: 56,
                padding: 0,
                valueField: 'value',
                displayField: 'name',
                dataIndex: 'name',
                haveReset: true,
                /*
                                hideTrigger: true,
                */
                defaultColumnConfig: {
                    text: '内置可选图标(无符合,可自行上传)',
                },
                matchFieldWidth: false,
                treePanelConfig: {
                    width: 450,

                },
                listeners: {
                    //指定图片配置的rtType-30220937
                    afterrender: function () {
                        var treeCombo = this;
                        var url = adminPath + 'api/rtTypes/30220937/rtAttributeDefs';
                        JSAjaxRequest(url, 'GET', true, null, false, function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                if (responseText.success) {
                                    var result = responseText.data;
                                    var rootNode = treeCombo.tree.getRootNode();
                                    result = result.map(function (item) {
                                        return {
                                            name: item.name,
                                            value: '',
                                            expanded: true,
                                            children: item.options
                                        }
                                    });
                                    rootNode.appendChild(result);
                                    treeCombo.tree.expandAll();
                                }
                            }
                        })
                    }
                },
                store: Ext.create('Ext.data.TreeStore', {
                    fields: [
                        'name', 'value'
                    ],
                    root: {}
                }),
                initEvents: function () {
                    var me = this;
                    //这里强行调用指定方法，由于是强行写的的，没有EXT类继承体系中的相关字段，无法调用me.callParent
                    me.__proto__.initEvents.apply(this, arguments || []);
                    me.mon(me.inputEl, 'click', me.onTriggerClick, me);
                },
                setValue: function (value) {

                    var me = this;
                    value = (value || '').split(',').pop();
                    //这里强行调用指定方法，由于是强行写的的，没有EXT类继承体系中的相关字段，无法调用me.callParent
                    Ext.form.field.Text.prototype.setValue.apply(this, [value] || []);
                    me.rawData = value;
                },
            },
            getValue: function () {
                var me = this;
                var filePath = me.getComponent('filePath');
                return filePath.getDisplayValue();
            }
        };

        var isOrderly = {
            xtype: 'checkbox',
            name: 'isOrderly',
            itemId: 'isOrderly',
            fieldLabel: i18n.getKey('isOrderly')
        };

        var imageLibGroupId = {
            xtype: 'uxfieldcontainer',
            itemId: 'imageLibGroupId',
            name: 'imageLibGroupId',
            layout: 'hbox',
            allowBlank: true,
            defaults: {},
            labelAlign: 'left',
            tipInfo: 'imageLibGroupId相同的导航项将会使用相同的图片库',
            fieldLabel: i18n.getKey('imageLibGroupId'),
            isValid: function () {
                var me = this;
                me.Errors[me.getFieldLabel()] = '该输入项为必输项';
                return me.getComponent('imageLibGroupId').isValid();
            },
            diySetValue: function (data) {
                var me = this;
                me.getComponent('imageLibGroupId').setValue(data);
            },
            diyGetValue: function () {
                var me = this;
                return me.getComponent('imageLibGroupId').getValue();
            },
            items: [
                {
                    xtype: 'numberfield',
                    name: 'imageLibGroupId',
                    fieldLabel: false,
                    flex: 1,
                    minValue: 0,
                    margin: '0 5 0 0',
                    hideTrigger: true,
                    allowBlank: true,
                    itemId: 'imageLibGroupId'
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('selfCreate'),
                    width: 65,
                    handler: function (button) {
                        var id = JSGetCommonKey();
                        button.ownerCt.getComponent('imageLibGroupId').setValue(id);
                    }
                }
            ]
        };

        var randomRuleGroupId = {
            xtype: 'uxfieldcontainer',
            itemId: 'randomRuleGroupId',
            name: 'randomRuleGroupId',
            layout: 'hbox',
            allowBlank: true,
            defaults: {},
            labelAlign: 'left',
            tipInfo: '上传PDF文件排序规则\n' +
                '不同的步骤 排序规相同需要通过这个ID来确认',
            fieldLabel: i18n.getKey('randomRule GroupId'),
            isValid: function () {
                var me = this;
                me.Errors[me.getFieldLabel()] = '该输入项为必输项';
                return me.getComponent('randomRuleGroupId').isValid();
            },
            diySetValue: function (data) {
                var me = this;
                me.getComponent('randomRuleGroupId').setValue(data);
            },
            diyGetValue: function () {
                var me = this;
                return me.getComponent('randomRuleGroupId').getValue();
            },
            items: [
                {
                    xtype: 'numberfield',
                    name: 'randomRuleGroupId',
                    fieldLabel: false,
                    flex: 1,
                    minValue: 0,
                    margin: '0 5 0 0',
                    hideTrigger: true,
                    haveReset: true,
                    allowBlank: true,
                    itemId: 'randomRuleGroupId'
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('selfCreate'),
                    width: 65,
                    handler: function (button) {
                        var id = JSGetCommonKey();
                        button.ownerCt.getComponent('randomRuleGroupId').setValue(id);
                    }
                }
            ]
        };

        var navItemQuantityExpression = Ext.Object.merge({
            xtype: 'expressionfield',
            tipInfo: i18n.getKey('navItemQuantity'),
            width: 450,
            hidden: true,
            disabled: true,
            allowBlank: false,
            expressionConfig: {
                contentAttributeStore: Ext.data.StoreManager.get('contentAttributeStore'),
            },
            isFormField: true,
            name: 'navItemQuantityExpression',
            autoFitErrors: true,
            itemId: 'navItemQuantityExpression',
            combineErrors: true,
            fieldLabel: i18n.getKey('navItemQuantity'),
            defaultResultType: 'Number',
            defaultClazz: null,
        }, contextTemplate);

        var navItemQuantity = {
            title: i18n.getKey('导航项数量'),
            xtype: 'uxfieldset',
            name: 'navItemQuantity',
            itemId: 'uxfieldset',
            width: 850,
            extraButtons: {
                switchBtn: {
                    xtype: 'button',
                    tooltip: '切换输入模式',
                    margin: '0 0 0 10',
                    componentCls: 'btnOnlyIcon',
                    iconCls: 'icon_switch',
                    handler: function (btn) {
                        var fieldSet = this.ownerCt.ownerCt;
                        var expression = fieldSet.items.items[0];
                        var ruleGrid = fieldSet.items.items[1];
                        fieldSet.setWidth(expression.hidden ? 500 : 850);
                        expression.setVisible(expression.hidden);
                        expression.setDisabled(!expression.disabled);
                        ruleGrid.setVisible(ruleGrid.hidden);
                        ruleGrid.setDisabled(!ruleGrid.disabled);
                    }
                }
            },
            items: [
                navItemQuantityExpression,
                {
                    xtype: 'qtyrulegrid',
                    name: 'navItemQuantityRules',
                    itemId: 'navItemQuantityRules',
                    width: 800,
                    fieldLabel: i18n.getKey('navItemQuantity'),
                    outputValueFieldConfig: {
                        tipInfo: '日历类型的导航项数量=月份数量+封面数量'
                    },
                }
            ],
            diySetValue: function (data) {
                var fieldSet = this;
                var expression = fieldSet.getComponent('navItemQuantityExpression');
                var ruleGrid = fieldSet.getComponent('navItemQuantityRules');
                if (data.navItemQuantityRules) {
                    //有这个配置优先使用
                    fieldSet.setWidth(850);
                    expression.setVisible(false);
                    expression.setDisabled(true);
                    ruleGrid.setVisible(true);
                    ruleGrid.setDisabled(false);
                    ruleGrid.setSubmitValue(data.navItemQuantityRules);
                    expression.setValue(data.navItemQuantityExpression);
                } else if (data.navItemQuantityExpression) {
                    fieldSet.setWidth(500);
                    expression.setVisible(true);
                    expression.setDisabled(false);
                    ruleGrid.setVisible(false);
                    ruleGrid.setDisabled(true);
                    expression.setValue(data.navItemQuantityExpression);
                }
            },
            diyGetValue: function () {
                var fieldSet = this;
                var data = fieldSet.getValue();
                var ruleGrid = fieldSet.getComponent('navItemQuantityRules');
                if (data.navItemQuantityRules) {
                    var conditionController = Ext.create('CGP.common.condition.controller.Controller', {
                        contentAttributeStore: Ext.StoreManager.get('contentAttributeStore')
                    });
                    var valueEx = conditionController.builderExpression(ruleGrid.getSubmitValue(), 'Number');
                    data.navItemQuantityExpression = valueEx.expression;
                }
                console.log(data);
                return data;
            }
        };

        var multilingualKey = {
            name: 'multilingualKey',
            itemId: 'multilingualKey',
            readOnly: true,
            fieldStyle: 'background-color: silver',
            fieldLabel: i18n.getKey('displayNameKeys'),
            xtype: 'multilanguagefield',
            listeners: {
                afterrender: function () {
                    this.setValue({name: 'MONTH'})
                }
            }
        };

        var startMonthValueRules = {
            xtype: 'qtyrulegrid',
            name: 'startMonthValueRules',
            itemId: 'startMonthValueRules',
            width: 800,
            allowBlank: false,
            outputValueFieldConfig: {
                xtype: 'textfield',
                emptyText: '格式:2021-7',
                regex: /^(\d{4})-((0|1){0,1}\d{1})$/,
                regexText: '格式如:2021-7'
            },
            fieldLabel: i18n.getKey('日历起始月份规则'),
            diySetValue: function (data) {
                var fieldSet = this;
                fieldSet.setSubmitValue(data);

            },
            diyGetValue: function () {
                var fieldSet = this;
                var data = fieldSet.getSubmitValue();
                console.log(data);
                return data;
            }
        };

        var targetCollectionSource = {
            xtype: 'pc_dynamic_selector',
            border: 1,
            width: 1200,
            labelAlign: 'left',
            name: 'targetCollectionSource',
            itemId: 'targetCollectionSource',
            fieldLabel: i18n.getKey('PC动态选择器'),
            allowBlank: false,
        };

        var resultItems = [];
        if (data.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavItemDTO') {
            resultItems = [clazz, description, index, targetSelector2, displayNameKey, imagePath,
                previewItem, showWhenPreview, imageLibGroupId, randomRuleGroupId];
        } else if (data.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavItemDTO') {
            resultItems = [clazz, description, targetCollectionSource, navItemIndexExpression, displayNameKeysExpression,
                displayNameExpression, imagePathExpression, previewItem, showWhenPreview, imageLibGroupId, randomRuleGroupId];
        } else if (data.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.CalendarNavItemDTO') {
            resultItems = [clazz, description, targetCollectionSource, navItemIndexExpression, multilingualKey,
                startMonthValueRules, previewItem, showWhenPreview, imageLibGroupId, randomRuleGroupId];
        } else if (data.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavBarDTO') {
            resultItems = [clazz, description, isOrderly];
        } else if (data.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavBarDTO') {
            resultItems = [clazz, description, isOrderly, navItemQuantity];
        }
        me.add(resultItems);
        me.componentInit = false;

    },
    setValue: function (data) {
        var me = this;
        var items = me.items.items;
        me.parentNode = data.parent;
        me.dataId = data.id;
        me.clearErrorMsg();
        Ext.Array.each(items, function (item) {
            if (item.name == 'navItemQuantity') {
                //特殊处理下navItemQuantity
                item.diySetValue(data);
            } else if (!Ext.isEmpty(data[item.name])) {
                if (item.diySetValue) {
                    item.diySetValue(data[item.name]);
                } else {
                    item.setValue(data[item.name]);
                }
            }
        })
    },
    getValue: function () {
        var me = this;
        var data = {};
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (item.name == 'navItemQuantity') {
                var navItemQuantity = item.diyGetValue();
                data = Ext.Object.merge(data, navItemQuantity);
            } else if (item.diyGetValue) {
                data[item.name] = item.diyGetValue();
            } else {
                data[item.name] = item.getValue();
            }
        });
        if (!Ext.isEmpty(me.parentNode)) {
            data.parent = me.parentNode;
        }
        console.log(data)
        data.id = me.dataId;
        return data;
    }
});
