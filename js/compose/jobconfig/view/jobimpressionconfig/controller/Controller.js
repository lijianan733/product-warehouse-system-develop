/**
 * Created by nan on 2020/6/24.
 */
Ext.define('CGP.compose.jobconfig.view.jobimpressionconfig.controller.Controller', {
    /**
     * 添加或修改jobImpressionConfig
     */
    saveJobImpressionConfig: function (tab, data) {
        var method = 'POST';
        JSSetLoading(true);
        tab.updateLayout();
        var url = composingPath + 'api/jobImpressionConfigs';
        if (tab.createOrEdit == 'edit') {
            method = 'PUT';
            url = composingPath + 'api/jobImpressionConfigs/' + tab.recordData._id;
            data._id = tab.recordData._id;
            //无selectionMode
        }
        //如果是.cn的网站，需要在接口参数中添加指定平台
        if (JSJudgeEnv() == 'pop_print') {
            url = JSSetUrlParams(url, 'platform', JSJudgeEnv());
        }
        //新的需求：保留旧数据不变，新添加的数据用selectConfig代替selectionMode和impressionSelectExpression
        //selectionMode为single时，使用SingleSelectConfig,即多选一
        //当 一个出一个和多个全出时，不用传改参数
        if (tab.version == 'V1') {

        } else if (tab.version == 'V2') {
            data.selectConfig = {
                clazz: data.selectionMode == 'SINGLE' ? 'com.qpp.impression.domain.impression.SingleSelectConfig' : 'com.qpp.impression.domain.impression.MultiSelectConfig'
            }
            if (data.impressionSelectExpression) {//有选版表达式
                data.selectConfig.selectExpression = data.impressionSelectExpression;
            } else {//无选版表达式
                if (data.selectionMode == 'SINGLE') {//多选一默认表达式
                    data.selectConfig.selectExpression = {
                        "resultType": "String",
                        "expressionEngine": "JavaScript",
                        "inputs": [],
                        "expression": "function expression() {\r\n    var indicators = arguments[0].context.indicators;\r\n    return indicators[0]?'':indicators[0].impressionName;\r\n}",
                        "clazz": "com.qpp.cgp.expression.Expression"
                    };
                } else {//全选默认表达式
                    data.selectConfig.selectExpression = {
                        "resultType": "String",
                        "expressionEngine": "JavaScript",
                        "inputs": [],
                        "expression": "function expression() {\r\n    var indicators = arguments[0].context.indicators;\r\n    var result=[];\r\n    if(Ext.isArray(indicators))\r\n        result=indicators.map(function (item){\r\n            return item.impressionName;\r\n        });\r\n    return result;\r\n}",
                        "clazz": "com.qpp.cgp.expression.Expression"
                    };

                }
            }
            delete data.impressionSelectExpression;
            delete data.selectionMode;
        }
        JSAjaxRequest(url, method, true, data, i18n.getKey('saveSuccess'), function (require, success, response) {
            if (success) {
                JSSetLoading(false);
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    tab.recordData = responseMessage.data;
                    tab.createOrEdit = 'edit';
                    var jobImpressionConfig = top.Ext.getCmp('tabs').getComponent('jobImpressionConfig');
                    jobImpressionConfig.setTitle(i18n.getKey('edit') + i18n.getKey('大版配置'));
                }
            }
        }, true);
    },

    /**
     * 控制显示选版表达式
     * @param templateConfigForm
     */
    showSelectExpression: function (templateConfigForm, newValue) {
        var impressionSelectExpression = templateConfigForm.getDockedItems('toolbar[dock="top"]')[0].getComponent('impressionSelectExpression');
        var testImpressionSelectExpression = templateConfigForm.getDockedItems('toolbar[dock="top"]')[0].getComponent('testImpressionSelectExpression');
        if (templateConfigForm.items.items.length > 1 && newValue == 'SINGLE') {
            //当选择模式为多选一时，且配置了多个大版，需要配置选版表达式
            impressionSelectExpression.show();
            testImpressionSelectExpression.show();
        } else {
            impressionSelectExpression.hide();
            testImpressionSelectExpression.hide();
        }
    },
    /**
     * 构建选版表达式的上下文
     */
    builderContext: function (data) {
        var result = [];
        var impressions = data.impressions;
        impressions.map(function (item, index) {
            var sheets = item.sheets || [];
            var sheetTemplatesQty = {};
            var sheetTemplateNamesQty = {};
            sheets.map(function (sheet) {
                sheetTemplatesQty[sheet._id] = '模拟值,number类型';
                sheetTemplateNamesQty[sheet.name] = '模拟值,number类型';
            });
            result.push({
                "impressionId": item._id,
                "impressionName": item.name,
                "isSupported": '模拟值,boolean类型',
                "lossArea": '模拟值,string类型',
                "printQty": '模拟值,number类型',
                "sheetTemplatesQty": sheetTemplatesQty,
                "sheetTemplateNamesQty": sheetTemplateNamesQty
            });
        });
        return result;
    },
    sheetTypeWind: function (impressionFieldSet) {
        var me = this;
        var win = Ext.create("Ext.window.Window", {
            itemId: "sheetTypeWind",
            title: i18n.getKey('选择sheet模板类型'),
            modal: true,
            bodyPadding: 10,
            layout: 'fit',
            items: [
                {
                    xtype: 'form',
                    padding: 10,
                    border: false,
                    items: [
                        {
                            xtype: 'combo',
                            itemId: 'sheetType',
                            name: 'sheetType',
                            editable: false,
                            fieldLabel: i18n.getKey('sheet模板类型'),
                            width: 380,
                            store: Ext.create('Ext.data.Store', {
                                fields: ['value', 'displayName'],
                                data: [
                                    {
                                        "value": "ImpressionSheetTemplateConfig",
                                        "displayName": i18n.getKey('ImpressionSheetTemplateConfig')
                                    },
                                    {
                                        "value": "AbstractFixedImpressionSheetConfig",
                                        "displayName": i18n.getKey('FixedImpressionSheetConfig')
                                    }
                                ]
                            }),
                            queryMode: 'local',
                            displayField: 'displayName',
                            valueField: 'value',
                            value: 'ImpressionSheetTemplateConfig',
                            allowBlank: false
                        }
                    ]
                }
            ],
            bbar: ['->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    iconCls: 'icon_agree',
                    handler: function (btn) {
                        var wind = btn.ownerCt.ownerCt;
                        var sheetType = wind.down('form').getComponent('sheetType');
                        var sheetFieldSet = impressionFieldSet.addNewConfig(sheetType.getValue());
                        sheetFieldSet.expand();
                        wind.close();
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('cancel'),
                    iconCls: 'icon_cancel',
                    handler: function (btn) {
                        btn.ownerCt.ownerCt.close();
                    }
                }]
        }).show();
    },

    /**
     * 设置大版的基础信息
     */
    setImpressionBaseInfo: function (fieldSet, outForm) {
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            constrain: true,
            title: (fieldSet ? i18n.getKey('修改') : i18n.getKey('新建')) + i18n.getKey('大版信息'),
            layout: 'fit',
            items: [{
                xtype: 'errorstrickform',
                border: false,
                width: 450,
                isValidForItems: true,
                layout: {
                    type: 'vbox',
                    align: 'center',
                    pack: 'center'
                },
                defaults: {
                    allowBlank: false,
                    margin: '5 25 5 25',
                    width: '100%'
                },
                items: [
                    {
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('大版名称'),
                        name: 'name',
                        value: fieldSet?.name,
                        itemId: 'name',
                    },
                    {
                        xtype: 'numberfield',
                        fieldLabel: i18n.getKey('sortOrder'),
                        name: 'sortOrder',
                        minValue: 0,
                        value: fieldSet?.sortOrder,
                        itemId: 'sortOrder',
                    },
                    {
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('type'),
                        name: 'type',
                        value: fieldSet?.type,
                        itemId: 'type',
                    },
                    {
                        xtype: 'combovalueexfield',
                        fieldLabel: i18n.getKey('是否为混排的大版'),
                        name: 'condition',
                        itemId: 'condition',
                        resultType: 'Boolean',
                        returnType: 'expression',
                        allowBlank: true,
                        tipInfo: '该条件先于选版表达式执行,执行结果为true的大版才能到下一步选版表达式处进一步筛选。',
                        value: fieldSet?.condition ? fieldSet.condition : null,
                        exampleData: [
                            {
                                display: '是',
                                expression: "function expression(args) { return args.context.mixRange == 'ORDERITEM' || args.context.mixRange == 'ORDER'; }",
                                tag: 'true'
                            },
                            {
                                display: '否',
                                expression: "function expression(args) { return args.context.mixRange == 'NONE' || args.context.mixRange == 'UNKNOWN'; }",
                                tag: 'false'
                            },
                        ]
                    }
                ]
            }],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        var form = win.items.items[0];
                        if (form.isValid()) {
                            var data = form.getValue();
                            console.log(data);
                            win.close();
                            //新建
                            if (fieldSet) {
                                var title = '大版：' + i18n.getKey(data.name) + '； 排列次序:' + data.sortOrder + '； type：' + data.type;
                                fieldSet.setTitle(
                                    "<font size='2' style= ' color:green;font-weight: bold'>" + i18n.getKey(title) + '</font>'
                                );
                                fieldSet.name = data.name;
                                fieldSet.sortOrder = data.sortOrder;
                                fieldSet.type = data.type;
                                fieldSet.condition = data.condition;
                            } else {
                                //编辑
                                data.sheets = [];
                                var impressConfig = outForm.addConfigItem(data);
                                impressConfig.name = data.name;
                                impressConfig.sortOrder = data.sortOrder;
                                impressConfig.type = data.type;
                                impressConfig.condition = data.condition;
                                impressConfig.expand();
                            }
                        }
                    }
                }
            }
        });
        win.show();

    }

})
