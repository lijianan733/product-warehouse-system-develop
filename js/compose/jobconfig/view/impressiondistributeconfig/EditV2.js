/**
 * Created by nan on 2020/11/19
 */

/**
 * Created by nan on 2020/7/14.
 * 根据选择的impressionTemplateConfig显示其需配置的sheet分发配置列表
 *
 */
Ext.Loader.syncRequire([
    'CGP.compose.jobconfig.view.impressiondistributeconfig.view.SheetDistributeConfigFieldSetV2',
    'CGP.compose.jobconfig.view.impressiondistributeconfig.model.ImpressionDistributeConfigModel',
    'CGP.compose.jobconfig.view.impressiondistributeconfig.config.Config',
    'CGP.compose.jobconfig.view.jobimpressionconfig.view.SheetFieldSet',
    'CGP.compose.jobconfig.view.impressiondistributeconfig.view.SheetDistributeGroupFieldSet',
    'CGP.compose.jobconfig.view.impressiondistributeconfig.view.SheetDistributeConfigFieldSetV2',
    'CGP.compose.jobconfig.view.impressiondistributeconfig.view.MultiLanguageField',
    'CGP.compose.jobconfig.view.impressiondistributeconfig.view.MultiLanguageFieldV2',


]);
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
    });
    var jobConfigId = JSGetQueryString('jobConfigId');
    var jobDistributeConfigId = JSGetQueryString('jobDistributeConfigId');
    var recordId = JSGetQueryString('recordId');
    var controller = Ext.create('CGP.compose.jobconfig.view.impressiondistributeconfig.controller.Controller');
    var form = Ext.widget('errorstrickform', {
        autoScroll: true,
        isValidForItems: true,//是否校验时用getFields来获取所有field
        createOrEdit: recordId ? 'edit' : 'create',
        tbar: {
            items: [
                {
                    xtype: 'button',
                    text: i18n.getKey('save'),
                    iconCls: 'icon_save',
                    handler: function (btn) {
                        var form = btn.ownerCt.ownerCt;
                        if (form.isValid()) {
                            var data = form.getValue();
                            console.log(data);
                            controller.saveImpressionDistributeConfig(form, data, jobDistributeConfigId);
                        }
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('refresh'),
                    iconCls: 'icon_refresh',
                    handler: function (btn) {
                        location.reload();
                    }
                }
            ]
        },
        defaults: {
            padding: '3 10 3 40',
            allowBlank: false,
            width: 1100
        },
        impressionData: null,//指定大版的配置信息
        listeners: {
            afterrender: function (form) {
                var me = this;
                var impressionId = JSGetQueryString('impressionId');
                var jobImpressionConfig = controller.getJobImpressionConfig(jobConfigId);
                var impressionIdField = me.getComponent('impressionId');
                var impressionNameField = me.getComponent('impressionName');
                var impressionTemplateConfig = null;
                //取出对应的大版模板，添加对应的数据sheet组件
                for (var i = 0; i < jobImpressionConfig.impressions.length; i++) {
                    var impression = jobImpressionConfig.impressions[i];
                    if (impression._id == impressionId) {
                        me.impressionData = impression;
                        impressionNameField.setValue(impression.name);
                        impressionIdField.setValue(impression._id);
                        break;
                    }
                }

                //设置值
                if (recordId) {
                    var proxy = CGP.compose.jobconfig.view.impressiondistributeconfig.model.ImpressionDistributeConfigModel.getProxy();
                    proxy.url = composingPath + 'api/jobDistributeConfigs/' + jobDistributeConfigId + '/impressionDistributeConfigs';
                    CGP.compose.jobconfig.view.impressiondistributeconfig.model.ImpressionDistributeConfigModel.load(recordId, {
                        scope: this,
                        failure: function (record, operation) {
                            //do something if the load failed
                        },
                        success: function (record, operation) {
                            form.createOrEdit = 'edit';
                            form.recordData = record.getData();
                            form.setValue(form.recordData);
                        },
                        callback: function (record, operation) {
                            //do something whether the load succeeded or failed
                        }
                    })
                }
            },
        },
        isValid: function () {
            var me = this;
            this.msgPanel.hide();
            var isValid = true,
                errors = {};
            me.items.items.forEach(function (f) {
                if (f.xtype != 'toolbar') {
                    if (!f.isValid()) {
                        var errorInfo = f.getErrors();
                        if (Ext.isObject(errorInfo) && !Ext.Object.isEmpty(errorInfo)) {//处理uxfieldContainer的错误信息
                            errors = Ext.Object.merge(errors, errorInfo);
                        } else {
                            errors[f.getFieldLabel()] = errorInfo;
                        }
                        isValid = false;
                    }
                }
            });
            isValid ? null : this.showErrors(errors);
            return isValid;
        },
        getValue: function () {
            var me = this;
            var result = {
                distributeConfigs: []
            };
            me.items.items.forEach(function (f) {
                if (f.xtype != 'toolbar') {
                    result[f.name] = f.getValue();
                }
            });
            return result;
        },
        setValue: function (data) {
            var me = this;
            me.items.items.forEach(function (f) {
                if (f.xtype != 'toolbar') {
                    if (!Ext.isEmpty(data[f.getName()])) {
                        f.setValue(data[f.getName()]);
                    }
                }
            });
        },

        items: [
            {
                name: 'impressionConfigId',
                xtype: 'textfield',
                readOnly: true,
                width: 400,
                fieldStyle: 'background-color:silver',
                itemId: 'impressionId',
                fieldLabel: i18n.getKey('大版配置编号'),
            },
            {
                name: 'impressionName',
                xtype: 'textfield',
                readOnly: true,
                width: 400,
                fieldStyle: 'background-color:silver',
                itemId: 'impressionName',
                fieldLabel: i18n.getKey('大版配置名称'),
            },
            {
                name: 'clazz',
                xtype: 'textfield',
                itemId: 'clazz',
                hidden: true,
                value: 'com.qpp.impression.distribute.domain.V2ImpressionDistributeConfig'
            },
            {
                xtype: 'toolbar',
                color: 'black',
                width: '100%',
                bodyStyle: 'border-color:white;',
                border: '0 0 1 0',
                itemId: 'pagePCGenerateConfigToolBar',
                items: [
                    {
                        xtype: 'displayfield',
                        fieldLabel: false,
                        value: "<font style= ' color:green;font-weight: bold'>" + i18n.getKey('sheets分发配置') + '</font>'
                    },
                    {
                        xtype: 'button',
                        text: i18n.getKey('add'),
                        iconCls: 'icon_add',
                        listeners: {
                            menushow: function (button, menu) {
                                var distributeConfigs = button.ownerCt.ownerCt.getComponent('distributeConfigs');
                                var isHasUnMergeFieldSet = false;
                                for (var i = 0; i < distributeConfigs.items.items.length; i++) {
                                    var item = distributeConfigs.items.items[i];
                                    if (item.type == 'merge') {

                                    } else {
                                        isHasUnMergeFieldSet = true;
                                        break;
                                    }
                                }
                                menu.items.items[1].setDisabled(isHasUnMergeFieldSet);
                            }
                        },
                        menu: {
                            items: [
                                {
                                    text: i18n.getKey('添加非合并分组'),
                                    //只能存在一个
                                    handler: function (btn) {
                                        var form = btn.ownerCt.ownerButton.ownerCt.ownerCt;
                                        var sheetContainer = form.getComponent('distributeConfigs');
                                        controller.addGroupFieldSet(sheetContainer, 'unMerge', form.impressionData);
                                    }
                                },
                                {
                                    text: i18n.getKey('添加合并分组'),
                                    handler: function (btn) {
                                        var form = btn.ownerCt.ownerButton.ownerCt.ownerCt;
                                        var sheetContainer = form.getComponent('distributeConfigs');
                                        controller.addGroupFieldSet(sheetContainer, 'merge', form.impressionData);
                                    }
                                },
                            ]
                        }
                    }
                ]
            },
            {
                xtype: 'uxfieldcontainer',
                name: 'distributeConfigs',
                width: '100%',
                itemId: 'distributeConfigs',
                msgTarget: 'none',
                defaults: {
                    width: '100%'
                },
                setValue: function (data) {
                    var me = this;
                    var form = me.ownerCt;
                    //整理下数据
                    me.removeAll();
                    var unMergeData = [];
                    for (var i = 0; i < data.length; i++) {
                        var item = data[i];
                        if (item.clazz == 'com.qpp.impression.distribute.domain.MergeSheetDistributeConfig') {//分组
                            var sheetContainer = form.getComponent('distributeConfigs');
                            controller.addGroupFieldSet(sheetContainer, 'merge', form.impressionData, item);
                        } else {
                            unMergeData.push(item);
                        }
                    }
                    if (unMergeData.length > 0) {
                        var sheetContainer = form.getComponent('distributeConfigs');
                        controller.addGroupFieldSet(sheetContainer, 'unMerge', form.impressionData, {
                            sheets: unMergeData
                        });
                    }
                },
                getValue: function () {
                    var me = this;
                    var result = [];
                    for (var i = 0; i < me.items.items.length; i++) {
                        var item = me.items.items[i];
                        var data = item.getValue();
                        if (item.type == 'merge') {
                            if (data) {
                                result.push(data);
                            }
                        } else {
                            if (data.length > 0) {
                                result = result.concat(data);
                            }
                        }
                    }
                    return result;
                },
                getErrors: function () {
                    var me = this;
                    console.log(me.Errors);
                    return me.Errors;
                },
                items: []
            }
        ],
    });
    page.add(form);
})


