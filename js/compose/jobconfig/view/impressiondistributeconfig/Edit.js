/**
 * Created by nan on 2020/7/14.
 * 根据选择的impressionTemplateConfig显示其需配置的sheet分发配置列表
 *
 */
Ext.Loader.syncRequire([
    'CGP.compose.jobconfig.view.impressiondistributeconfig.view.SheetDistributeConfigFieldSetV2',
    'CGP.compose.jobconfig.view.impressiondistributeconfig.model.ImpressionDistributeConfigModel',
    'CGP.compose.jobconfig.view.impressiondistributeconfig.config.Config',
    'CGP.compose.jobconfig.view.jobimpressionconfig.view.SheetFieldSet'
]);
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
    });
    var jobConfigId = JSGetQueryString('jobConfigId');
    var jobDistributeConfigId = JSGetQueryString('jobDistributeConfigId');
    var clazz = JSGetQueryString('clazz');
    var impressionId = JSGetQueryString('impressionId');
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
                }
            ]
        },
        defaults: {
            padding: '3 10 3 40',
            allowBlank: false,
            width: 400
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
                sheets: []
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
                fieldStyle: 'background-color:silver',
                itemId: 'impressionId',
                fieldLabel: i18n.getKey('大版配置编号'),
            },
            {
                name: 'impressionName',
                xtype: 'textfield',
                readOnly: true,
                fieldStyle: 'background-color:silver',
                itemId: 'impressionName',
                fieldLabel: i18n.getKey('大版配置名称'),
            },
            {
                name: 'clazz',
                xtype: 'combo',
                editable: false,
                fieldLabel: i18n.getKey('clazz'),
                itemId: 'clazz',
                readOnly: true,
                fieldStyle: 'background-color:silver',
                valueField: 'value',
                displayField: 'display',
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        'value', 'display'
                    ],
                    data: [
                        {
                            value: 'com.qpp.impression.distribute.domain.MergeImpressionDistributeConfig',
                            display: '合并'
                        },
                        {
                            value: 'com.qpp.impression.distribute.domain.NoMergeImpressionDistributeConfig',
                            display: '非合并'
                        }
                    ],

                }),
                listeners: {
                    change: function (combo, newValue, oldValue) {
                        var format = combo.ownerCt.getComponent('format');
                        var fileNameSuffix = combo.ownerCt.getComponent('fileNameSuffix');
                        var directory = combo.ownerCt.getComponent('directory');
                        var mergeType = combo.ownerCt.getComponent('mergeType');
                        if (newValue == 'com.qpp.impression.distribute.domain.MergeImpressionDistributeConfig') {
                            format.show();
                            format.setDisabled(false);
                            fileNameSuffix.show();
                            fileNameSuffix.setDisabled(false);
                            directory.show();
                            directory.setDisabled(false);
                            mergeType.show();
                            mergeType.setDisabled(false);

                        } else {
                            format.hide();
                            format.setDisabled(true);
                            fileNameSuffix.hide();
                            fileNameSuffix.setDisabled(true);
                            directory.hide();
                            directory.setDisabled(true);
                            mergeType.hide();
                            mergeType.setDisabled(true);
                        }
                    }
                }
            },
            {
                name: 'mergeType',
                xtype: 'combo',
                editable: false,
                fieldLabel: i18n.getKey('mergeType'),
                itemId: 'mergeType',
                valueField: 'value',
                displayField: 'display',
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        'value', 'display'
                    ],
                    data: [
                        {
                            value: 'DIFFERENTVIEW',
                            display: 'DIFFERENTVIEW'
                        },
                        {
                            value: 'SAMEVIEW',
                            display: 'SAMEVIEW'
                        }

                    ],

                })
            },
            {
                name: 'fileNameSuffix',
                itemId: 'fileNameSuffix',
                xtype: 'textarea',
                allowBlank: true,
                height: 100,
                fieldLabel: i18n.getKey('fileNameSuffix'),
            },
            {
                name: 'directory',
                itemId: 'directory',
                xtype: 'textfield',
                allowBlank: true,
                fieldLabel: i18n.getKey('directory'),
            },
            {
                name: 'format',
                xtype: 'combo',
                fieldLabel: i18n.getKey('format'),
                itemId: 'format',
                editable: false,
                displayField: 'display',
                valueField: 'value',
                value: 'PDF',
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        'display', 'value'
                    ],

                    data: [
                        {
                            value: 'PDF',
                            display: 'PDF'
                        },
                        {
                            value: 'PDF',
                            display: 'SVG'
                        },
                        {
                            value: 'PDF',
                            display: 'PNG'
                        },
                        {
                            value: 'JPG',
                            display: 'JPG'
                        }
                    ]
                })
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
                    }
                ]
            },
            {
                xtype: 'uxfieldcontainer',
                name: 'sheets',
                width: '100%',
                defaults: {},
                itemId: 'sheets',
                msgTarget: 'none',
                setValue: function (data) {
                    var me = this;
                    var form = me.ownerCt;
                    for (var i = 0; i < me.items.items.length; i++) {
                        var item = me.items.items[i];
                        var clazz = form.recordData.clazz || JSGetQueryString('clazz');
                        item.clazz = clazz;
                        item.setValue(data[i]);
                    }
                },
                getValue: function () {
                    var me = this;
                    var result = [];
                    for (var i = 0; i < me.items.items.length; i++) {
                        var item = me.items.items[i];
                        result.push(item.getValue());
                    }
                    return result;
                },
                getErrors: function () {
                    var me = this;
                    console.log(me.Errors);
                    return me.Errors;
                },
                items: []

            },
        ],
        scrollData: {
            left: 0,
            top: 0
        },
        addSheetDistributeConfig: function (impressionSheetTemplateConfig, valueData) {
            var me = this;
            var sheets = me.getComponent('sheets');
            sheets.add({
                xtype: 'sheetdistributeconfigfieldsetv2',
                width: '100%',
                clazz: clazz,
                type: clazz == 'com.qpp.impression.distribute.domain.MergeImpressionDistributeConfig' ? 'merge' : 'unMerge',
                legendItemConfig: {},
                name: impressionSheetTemplateConfig.name || impressionSheetTemplateConfig._id,
                title: impressionSheetTemplateConfig.name || impressionSheetTemplateConfig._id,
                impressionSheetTemplateConfig: impressionSheetTemplateConfig,
            });
        },
        listeners: {
            afterrender: function (form) {
                var me = this;
                me.addEvents({
                    "scroll": true,//监听滚动条事件
                });
                me.relayEvents(me.body.el, ['scroll']);
                var jobImpressionConfig = controller.getJobImpressionConfig(jobConfigId);
                var clazzField = me.getComponent('clazz');
                var impressionIdField = me.getComponent('impressionId');
                var impressionNameField = me.getComponent('impressionName');
                clazzField.setValue(clazz);
                var impressionTemplateConfig = null;
                //取出对应的大版模板，添加对应的数据sheet组件
                for (var i = 0; i < jobImpressionConfig.impressions.length; i++) {
                    var impression = jobImpressionConfig.impressions[i];
                    if (impression._id == impressionId) {
                        impressionTemplateConfig = jobImpressionConfig.impressions[i];
                        impressionNameField.setValue(impressionTemplateConfig.name);
                        impressionIdField.setValue(impressionTemplateConfig._id);
                        break;
                    }
                }
                for (var i = 0; i < impressionTemplateConfig.sheets.length; i++) {
                    var impressionSheetTemplateConfig = impressionTemplateConfig.sheets[i];
                    me.addSheetDistributeConfig(impressionSheetTemplateConfig);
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
            afterLayout: function () {
                var me = this;
                me.body.setScrollTop(me.scrollData.top);
            },
            //记录滚动条位置
            scroll: function () {
                var me = this;
                me.scrollData = me.body.getScroll();
            }
        }
    });
    page.add(form);
})


