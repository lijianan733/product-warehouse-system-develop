/**
 * @author xiu
 * @date 2023/4/24
 */
Ext.Loader.syncRequire([
    'CGP.materialdescriptioninfo.view.isValidBtn'
])
Ext.define('CGP.materialdescriptioninfo.view.ValueTemplate', {
    extend: 'Ext.form.FieldContainer',
    alias: 'widget.valuetemplate',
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
    initComponent: function () {
        var me = this,
            bomId = JSGetQueryString('bomId'),
            controller = Ext.create('CGP.materialdescriptioninfo.controller.Controller');

        me.items = [
            {
                xtype: 'textarea',
                name: 'textarea',
                itemId: 'textarea',
                width: 700,
                height: 200,
                // readOnly: true,
                // allowBlank: !!bomId,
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
                            separatorValue = addSmart.getComponent('separator').getValue();
                        // 失去焦点时 如果最后一个是+字符 自动删除掉+
                        if (value.charAt(value.length - 4) === separatorValue) {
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
                layout: 'vbox',
                width: 220,
                margin: '0 50 0 5',
                allowBlank: true,
                items: [
                    {
                        xtype: 'button',
                        text: i18n.getKey('clear'),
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
                        xtype: 'button',
                        text: i18n.getKey('useable') + i18n.getKey('param'),
                        iconCls: 'icon_grid',
                        itemId: 'param',
                        margin: '10 0 0 5',
                        handler: function (selectBtn) {
                            var valueTemplate = selectBtn.ownerCt.ownerCt,
                                bomId = JSGetQueryString('bomId'),
                                url = adminPath + 'api/materialDesc/' + me.materialId + '/context',
                                newUrl = bomId ? url + '?productConfigBomId=' + bomId : url;
                            JSSetLoading(true);
                            JSAjaxRequest(newUrl, 'GET', true, null, false, function (require, success, response) {
                                JSSetLoading(false);
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);

                                    if (responseText.success) {
                                        var viewPort = valueTemplate.ownerCt.ownerCt.ownerCt.ownerCt,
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

                                        var parameterGrid = null,
                                            parameterGridData = [];
                                        // 获取值变量的store
                                        if (parameterForm) {
                                            parameterGrid = parameterForm.getComponent('parameterGrid');
                                            parameterGridData = parameterGrid.store.proxy.data;
                                        }

                                        var win = Ext.create('Ext.window.Window', {
                                            title: i18n.getKey('add') + '_' + i18n.getKey('useable') + i18n.getKey('param'),
                                            width: 1000,
                                            height: 500,
                                            defaults: {
                                                split: true,
                                                hideCollapseTool: true
                                            },
                                            constrain: true,
                                            layout: "border",
                                            bbar: {
                                                xtype: 'bottomtoolbar',
                                                saveBtnCfg: {
                                                    text: i18n.getKey('add') + i18n.getKey('param'),
                                                    handler: function (btn) {
                                                        var win = btn.ownerCt.ownerCt,
                                                            centerPanel = win.getComponent('centerPanel'),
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
                                                                        // selectedPath = [...new Set((parentPath + materialInfo.selectedPath).split(','))].join(','),
                                                                        selectedPath = [...new Set((materialInfo.selectedPath).split(','))].join(','),
                                                                        path = materialInfo.selectedPath, //||me.path  //变量根据路径
                                                                        selectedId = controller.getPathToId(selectedPath), //变量根据id
                                                                        getValue = valueTemplate.diyGetString() && valueTemplate.diyGetString() + ' + ',
                                                                        newValue = `\nargs.context.materialDesc['${selectedPath}'].${item}`;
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
                                                },
                                            },
                                            items: [
                                                Ext.create("CGP.materialdescriptioninfo.view.WindowTree", {
                                                    region: 'west',
                                                    itemId: 'materialTree',
                                                    selectId: me.selectId
                                                }),
                                                Ext.create('CGP.materialdescriptioninfo.view.WindowCenterPanel', {
                                                    region: 'center',
                                                    itemId: 'centerPanel',
                                                    createPath: me.path,
                                                    newData: responseText.data,
                                                    parameterGridData: parameterGridData,
                                                    parameterGrid: parameterGrid
                                                })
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
                        xtype: 'isvalidbtn',
                        text: i18n.getKey('校验表达式'),
                        itemId: 'verification',
                    },
                    {
                        xtype: 'button',
                        text: i18n.getKey('valuePreview'),
                        iconCls: 'icon_check',
                        itemId: 'valuePreview',
                        margin: '10 0 0 5',
                        hidden: true,
                        handler: function (btn) {
                            var buttonGroup = btn.ownerCt,
                                container = buttonGroup.ownerCt,
                                textarea = container.getComponent('textarea');
                            bomId = JSGetQueryString('bomId'),
                                url = adminPath + 'api/materialDesc/' + me.materialId + '/context',
                                newUrl = bomId ? url + '?productConfigBomId=' + bomId : url;
                            JSAjaxRequest(newUrl, 'GET', true, null, false, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);

                                    if (responseText.success) {
                                        var text = controller.valueTemplateValuePreview(textarea.getValue(), responseText.data);
                                        Ext.create('Ext.window.Window', {
                                            modal: true,
                                            width: 500,
                                            constrain: true,
                                            title: i18n.getKey('值预览'),
                                            layout: 'fit',
                                            items: [
                                                {
                                                    xtype: 'displayfield',
                                                    itemId: 'verificationMode',
                                                    autoScroll: true,
                                                    value: JSAutoWordWrapStr(text),
                                                },
                                            ],
                                        }).show();
                                    }
                                }
                            }, true);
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