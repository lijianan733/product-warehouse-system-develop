/**
 * @author xiu
 * @date 2023/4/24
 */
Ext.Loader.syncRequire([
    'CGP.materialdescriptioninfo.view.isValidBtn'
])
Ext.define('CGP.materialdescriptioninfo.view.ProductInfoValueTemplate', {
    extend: 'Ext.form.FieldContainer',
    alias: 'widget.productinfovaluetemplate',
    layout: 'hbox',
    width: 1000,
    margin: '5 0 50 20',
    defaults: {
        margin: '5 0',
        minValue: 0,
        maxValue: 255,
        allowDecimals: false,
        labelWidth: 120,
        width: '100%'
    },
    path: null,
    selectId: null,
    productId: null,
    initComponent: function () {
        var me = this,
            productConfigBomId = JSGetQueryString('bomId'),
            controller = Ext.create('CGP.materialdescriptioninfo.controller.Controller');

        me.items = [
            {
                xtype: 'textarea',
                name: 'textarea',
                itemId: 'textarea',
                width: 800,
                minHeight: 500,
                msgTarget: 'none',
                fieldLabel: i18n.getKey('值模板'),
                tipInfo: `示例: args.context.materialDesc['179'].abc + ';' + args.context.materialDesc['124'].bca,<br>
                模板: 变量 + '字符' + 变量`,
                listeners: {
                    focus: function () {
                        var me = this,
                            value = me.getValue(),
                            fieldContainer = me.ownerCt,
                            buttonGroup = fieldContainer.getComponent('buttonGroup'),
                            addSmart = buttonGroup.getComponent('addSmart'),
                            smart = addSmart.getComponent('smart'),
                            separatorValue = addSmart.getComponent('separator').getValue(),
                            newData = smart.isAutoMation ? `${value} + ` : `${value} + '${separatorValue}' + `;

                        // 聚焦时 如果存在值默认在后方添加+
                        value && me.setValue(newData);
                    },
                    blur: function () {
                        var me = this,
                            value = me.getValue(),
                            fieldContainer = me.ownerCt,
                            buttonGroup = fieldContainer.getComponent('buttonGroup'),
                            addSmart = buttonGroup.getComponent('addSmart'),
                            smart = addSmart.getComponent('smart'),
                            separatorValue = addSmart.getComponent('separator').getValue();
                        // 失去焦点时 如果最后一个是+字符 自动删除掉+
                        if (!smart.isAutoMation && value.charAt(value.length - 4) === separatorValue) {
                            me.setValue(value.slice(0, -8))
                        } else if (value.charAt(value.length - 1) === '+') {
                            me.setValue(value.slice(0, -1))
                        }
                    }
                },
                diySetValue: function (data, isEnd) {
                    var me = this,
                        fieldContainer = me.ownerCt,
                        buttonGroup = fieldContainer.getComponent('buttonGroup'),
                        addSmart = buttonGroup.getComponent('addSmart'),
                        smart = addSmart.getComponent('smart'),
                        separatorValue = addSmart.getComponent('separator').getValue(),
                        newData = smart.isAutoMation ? data : `${data} + '${separatorValue}'`;

                    me.setValue(isEnd ? data : newData);
                }
            },
            {
                xtype: 'fieldcontainer',
                itemId: 'buttonGroup',
                layout: {
                    type: 'vbox',
                },
                width: 500,
                margin: '0 50 0 5',
                allowBlank: true,
                items: [
                    {
                        xtype: 'button',
                        text: i18n.getKey('清除内容'),
                        iconCls: 'icon_clear',
                        itemId: 'reset',
                        margin: '10 0 0 5',
                        handler: function (btn) {
                            var buttonGroup = btn.ownerCt,
                                container = buttonGroup.ownerCt,
                                textarea = container.getComponent('textarea');
                            textarea.setValue(null);
                        }
                    },
                    {
                        xtype: 'fieldcontainer',
                        itemId: 'addSmart',
                        layout: 'hbox',
                        hidden: true,
                        margin: '0 50 0 0',
                        items: [
                            {
                                xtype: 'button',
                                text: i18n.getKey('手动添加'),
                                isAutoMation: true,
                                itemId: 'smart',
                                iconCls: 'icon_add',
                                margin: '10 0 0 5',
                                handler: function (btn) {
                                    var fieldcontainer = btn.ownerCt,
                                        addSeparator = fieldcontainer.getComponent('addSeparator');

                                    function autoAdd(isAutoMation) {
                                        btn.setText(i18n.getKey(isAutoMation ? '自动添加' : '手动添加'));
                                        addSeparator.setVisible(!isAutoMation);
                                        btn.isAutoMation = !isAutoMation;
                                    }

                                    autoAdd(btn.isAutoMation);
                                }
                            },
                            {
                                xtype: 'button',
                                text: i18n.getKey('分隔符'),
                                itemId: 'addSeparator',
                                margin: '10 0 0 5',
                                handler: function (btn) {
                                    var buttonGroup = btn.ownerCt.ownerCt,
                                        container = buttonGroup.ownerCt,
                                        separator = btn.ownerCt.getComponent('separator'),
                                        separatorValue = separator.getValue(),
                                        textarea = container.getComponent('textarea'),
                                        getValue = textarea.getValue(),
                                        newValue = getValue ? `+ '${separatorValue}'` : `'${separatorValue}'`
                                    textarea.setValue(`${getValue} ${newValue} `);
                                }
                            },
                            {
                                xtype: 'combo',
                                itemId: 'separator',
                                width: 50,
                                editable: false,
                                matchFieldWidth: true,
                                valueField: 'value',
                                displayField: 'display',
                                value: ',',
                                margin: '10 0 0 5',
                                store: Ext.create('Ext.data.Store', {
                                    fields: [
                                        'value', 'display'
                                    ],
                                    data: [
                                        {
                                            value: ',',
                                            display: ', '
                                        },
                                        {
                                            value: ';',
                                            display: '; '
                                        },
                                        {
                                            value: '、',
                                            display: '、'
                                        },
                                        {
                                            value: '。',
                                            display: '。'
                                        },
                                        {
                                            value: '.',
                                            display: '. '
                                        },
                                        {
                                            value: '\/',
                                            display: '\/'
                                        },
                                    ]
                                })
                            },
                        ]
                    },
                    {
                        xtype: 'button',
                        text: i18n.getKey('可用参数'),
                        iconCls: 'icon_grid',
                        itemId: 'param',
                        margin: '10 0 0 5',
                        handler: function (selectBtn) {
                            var valueTemplate = selectBtn.ownerCt.ownerCt,
                                url = adminPath + 'api/materialDesc/' + me.materialId + '/context',
                                // 产品级需要添加bomId 物料级不需要
                                newUrl = productConfigBomId ? url + '?productConfigBomId=' + productConfigBomId : url;

                            JSSetLoading(true);
                            JSAjaxRequest(newUrl, 'GET', true, null, false, function (require, success, response) {
                                JSSetLoading(false);
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        var parameterGrid = null,
                                            parameterGridData = [],
                                            viewPort = valueTemplate.ownerCt.ownerCt.ownerCt.ownerCt,
                                            materialInfo = valueTemplate.ownerCt.ownerCt,
                                            leftTreePanel = viewPort.getComponent('bomTree'),
                                            parameterForm = materialInfo.getComponent('parameterForm'),
                                            valueForm = materialInfo.getComponent('valueForm'),
                                            tools = materialInfo.getDockedItems('toolbar[dock="top"]')[0];

                                        selectBtn.setDisabled(true);
                                        leftTreePanel && leftTreePanel.setDisabled(true);
                                        parameterForm && parameterForm.setDisabled(true);
                                        valueForm && valueForm.setDisabled(true);
                                        tools && tools.setDisabled(true);

                                        // 获取值变量的store
                                        if (parameterForm) {
                                            parameterGrid = parameterForm.getComponent('parameterGrid');
                                            parameterGridData = parameterGrid.store.proxy.data;
                                        }

                                        var win = Ext.create('Ext.window.Window', {
                                            title: i18n.getKey('add') + '_' + i18n.getKey('useable') + i18n.getKey('param'),
                                            width: 1200,
                                            height: 700,
                                            defaults: {
                                                split: true,
                                                hideCollapseTool: true
                                            },
                                            constrain: true,
                                            layout: "fit",
                                            items: [
                                                {
                                                    xtype: 'tabpanel',
                                                    itemId: 'tabpanel',
                                                    items: [
                                                        {
                                                            xtype: 'panel',
                                                            itemId: 'panel',
                                                            layout: "border",
                                                            title: i18n.getKey('物料描述参数'),
                                                            bbar: {
                                                                xtype: 'bottomtoolbar',
                                                                saveBtnCfg: {
                                                                    text: i18n.getKey('add') + i18n.getKey('param'),
                                                                    handler: function (btn) {
                                                                        var panel = btn.ownerCt.ownerCt,
                                                                            centerPanel = panel.getComponent('centerPanel'),
                                                                            materialInfo = centerPanel.getComponent('textparameterEditForm');

                                                                        if (materialInfo) {
                                                                            var selectData = materialInfo.getSelectionModel().getSelection(),
                                                                                nameArray = [];

                                                                            if (selectData.length) {
                                                                                // 获取选择数据的name数组
                                                                                selectData.forEach(item => nameArray.push(item.data.name));
                                                                                // 拼接name数据
                                                                                nameArray.forEach((item, index) => {
                                                                                    // 拼接选择路径
                                                                                    var parentPath = me.path ? me.path + ',' : '',
                                                                                        selectedPath = [...new Set((parentPath + materialInfo.selectedPath).split(','))].join(','),
                                                                                        path = materialInfo.selectedPath, //||me.path  //变量根据路径
                                                                                        selectedId = controller.getPathToId(selectedPath), //变量根据id
                                                                                        getValue = valueTemplate.diyGetString() && valueTemplate.diyGetString() + ' + ',
                                                                                        newValue = `\nargs.context.materialDesc['${path}'].${item}`;
                                                                                    valueTemplate.diySetString(getValue + newValue, nameArray.length - 1 === index);
                                                                                });

                                                                            } else {
                                                                                Ext.Msg.alert(i18n.getKey('prompt'), '请选择一条物料参数!')
                                                                            }
                                                                        } else {
                                                                            Ext.Msg.alert(i18n.getKey('prompt'), '请选择一条物料参数!')
                                                                        }
                                                                    }
                                                                },
                                                                cancelBtnCfg: {
                                                                    text: i18n.getKey('close'),
                                                                    handler: function (btn) {
                                                                        var win = btn.ownerCt.ownerCt.ownerCt.ownerCt;
                                                                        win.close();
                                                                    }
                                                                },
                                                            },
                                                            items: [
                                                                Ext.create("CGP.materialdescriptioninfo.view.WindowTree", {
                                                                    width: '50%',
                                                                    region: 'west',
                                                                    itemId: 'materialTree',
                                                                    selectId: me.selectId,
                                                                }),
                                                                Ext.create('CGP.materialdescriptioninfo.view.WindowCenterPanel', {
                                                                    region: 'center',
                                                                    itemId: 'centerPanel',
                                                                    createPath: me.path,  //外层tree列表选中路径
                                                                    newData: responseText.data,
                                                                    parameterGrid: parameterGrid,
                                                                    parameterGridData: parameterGridData,
                                                                }),
                                                            ]
                                                        },
                                                        Ext.create('CGP.materialdescriptioninfo.view.WindowProductAttributel', {
                                                            title: i18n.getKey('产品属性参数'),
                                                            itemId: 'productAttributel',
                                                            productId: me.productId,
                                                            bbar: {
                                                                xtype: 'bottomtoolbar',
                                                                saveBtnCfg: {
                                                                    text: i18n.getKey('add') + i18n.getKey('param'),
                                                                    handler: function (btn) {
                                                                        var panel = btn.ownerCt.ownerCt,
                                                                            productInfo = panel.getComponent('productAttributelInfo');

                                                                        if (productInfo) {
                                                                            var selectData = productInfo.getSelectionModel().getSelection(),
                                                                                nameArray = [];

                                                                            if (selectData.length) {
                                                                                // 获取选择数据的name数组
                                                                                selectData.forEach(item => nameArray.push({
                                                                                    attributeCode: item.data.code,
                                                                                    attributeId: item.data.attributeId,
                                                                                }));
                                                                                nameArray.forEach((item, index) => {
                                                                                    var {
                                                                                            attributeCode,
                                                                                            attributeId
                                                                                        } = item,
                                                                                        idValue = `args.context.productAttributeValue['${attributeId}']`,
                                                                                        codeValue = `attrs['${attributeCode}']`,
                                                                                        getValue = valueTemplate.diyGetString() && valueTemplate.diyGetString() + ' + ';
                                                                                    valueTemplate.diySetString(getValue + codeValue, nameArray.length - 1 === index);
                                                                                });
                                                                            } else {
                                                                                Ext.Msg.alert(i18n.getKey('prompt'), '请选择一条物料参数!')
                                                                            }
                                                                        } else {
                                                                            Ext.Msg.alert(i18n.getKey('prompt'), '请选择一条物料参数!')
                                                                        }
                                                                    }
                                                                },
                                                                cancelBtnCfg: {
                                                                    text: i18n.getKey('close'),
                                                                    handler: function (btn) {
                                                                        var win = btn.ownerCt.ownerCt.ownerCt.ownerCt;
                                                                        win.close();
                                                                    }
                                                                },
                                                            },
                                                        })
                                                    ]
                                                }
                                            ],
                                            listeners: {
                                                close: function () {
                                                    selectBtn.setDisabled(false);
                                                    leftTreePanel && leftTreePanel.setDisabled(false);
                                                    parameterForm && parameterForm.setDisabled(false);
                                                    valueForm && valueForm.setDisabled(false);
                                                    tools && tools.setDisabled(false);
                                                }
                                            }
                                        })
                                        win.show();
                                    }
                                }
                            });
                        }
                    },
                    {
                        xtype: 'isvalidbtn',
                        text: i18n.getKey('校验表达式'),
                        itemId: 'verification',
                    },
                    /* {
                         xtype: 'button',
                         text: i18n.getKey('valuePreview'),
                         iconCls: 'icon_grid',
                         itemId: 'valuePreview',
                         margin: '10 0 0 5',
                         // hidden: true,
                         handler: function (btn) {
                             var buttonGroup = btn.ownerCt,
                                 container = buttonGroup.ownerCt,
                                 textarea = container.getComponent('textarea');
                             controller.valueTemplateValuePreview(textarea.getValue());
                         }
                     },*/
                    {
                        xtype: 'button',
                        text: i18n.getKey('校验参数有效性'),
                        iconCls: 'icon_verification',
                        itemId: 'verificationParams',
                        margin: '10 0 0 5',
                        tooltip: '该校验会先(校验路径)通过后才会开始(校验键名),若路径与键名皆有错时,仅会归类在路径错误内!',
                        handler: function (btn) {
                            var buttonGroup = btn.ownerCt,
                                container = buttonGroup.ownerCt,
                                textarea = container.getComponent('textarea'),
                                textareaValue = textarea.getValue(),
                                {
                                    mismatchingKeyParams,
                                    mismatchingPathParams,
                                    mismatchingAttributeCodeParams,
                                } = controller.getVerificationParams(textareaValue, productConfigBomId, me.materialId, me.productId),
                                newMismatchingCodeParams = mismatchingKeyParams.map(item => {
                                    item['type'] = 'key';
                                    return item;
                                }),
                                newMismatchingPathParams = mismatchingPathParams.map(item => {
                                    item['type'] = 'path';
                                    return item;
                                }),
                                newMismatchingAttributeCodeParams = mismatchingAttributeCodeParams.map(item => {
                                    item['type'] = 'attributeCode';
                                    return item;
                                }),
                                mismatchingTotalParams = [
                                    ...newMismatchingCodeParams,
                                    ...newMismatchingPathParams,
                                    ...newMismatchingAttributeCodeParams,
                                ],
                                store = Ext.create('Ext.data.Store', {
                                    fields: ['originValue', 'key', 'path', 'type', 'attributeCode'],
                                    proxy: {
                                        type: 'pagingmemory',
                                    },
                                    groupField: 'type',
                                    data: mismatchingTotalParams,
                                });

                            if (mismatchingTotalParams?.length) {
                                controller.createVerificationParamsErrorGridWindow(store, null, function (win, selected) {
                                    win.close();
                                })
                            } else {
                                JSShowNotification({
                                    type: 'success',
                                    title: '值模板校验通过!'
                                })
                            }
                        }
                    },
                ]
            },
        ];
        me.callParent();
    },
    submitValue: Ext.emptyFn,
    getName: function () {
        var me = this;
        return me.name;
    },
    diySetValue: function (data) {
        if (data) {
            var me = this,
                textarea = me.getComponent('textarea'),
                expression = data?.expression?.expression || 'return ',
                // 获取第一个return之后 }之前的字符串
                regex = /return\s+([^}]+)\s*}/,
                match = expression.match(regex);
            match ? textarea.setValue(match[1]) : console.log("表达式中无值");
        }
    },
    diyGetValue: function () {
        var me = this,
            textarea = me.getComponent('textarea'),
            value = textarea.getValue();
        return value ? {
            "clazz": "com.qpp.cgp.value.ExpressionValueEx",
            "type": "String",
            "constraints": [],
            "expression": {
                "clazz": "com.qpp.cgp.expression.Expression",
                "resultType": "String",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": `function expression(args){ return ${value} }`,
                "multilingualKey": "com.qpp.cgp.expression.Expression"
            },
            "multilingualKey": "com.qpp.cgp.value.ExpressionValueEx"
        } : {
            "clazz": "com.qpp.cgp.value.ExpressionValueEx",
        };
    },
    diyGetString: function () {
        var me = this,
            textarea = me.getComponent('textarea'),
            value = textarea.getValue();
        return value;
    },
    diySetString: function (data, isEnd) {
        var me = this,
            textarea = me.getComponent('textarea');
        textarea.diySetValue(data, isEnd);
    },
})