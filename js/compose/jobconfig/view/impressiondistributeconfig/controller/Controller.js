/**
 * Created by nan on 2020/6/24.
 */
Ext.Loader.syncRequire([
    'CGP.compose.jobconfig.view.jobimpressionconfig.config.Config',
    'CGP.common.condition.view.ConditionFieldContainer'
])
Ext.define('CGP.compose.jobconfig.view.impressiondistributeconfig.controller.Controller', {
    /**
     * 添加或修改jobConfig
     */
    saveImpressionDistributeConfig: function (form, data, jobDistributeConfigId) {
        var method = 'POST';
        JSSetLoading(true, '加载中...');
        form.updateLayout();
        var url = composingPath + 'api/jobDistributeConfigs/' + jobDistributeConfigId + '/impressionDistributeConfigs';
        if (form.createOrEdit == 'edit') {
            method = 'PUT';
            data._id = form.recordData._id;
            url = composingPath + 'api/jobDistributeConfigs/' + jobDistributeConfigId + '/impressionDistributeConfigs/' + form.recordData._id;
        }
        //如果是.cn的网站，需要在接口参数中添加指定平台
        if (JSJudgeEnv() == 'pop_print') {
            url = JSSetUrlParams(url, 'platform', JSJudgeEnv());
        }
        Ext.Ajax.request({
            url: url,
            method: method,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: data,
            success: function (response) {
                JSSetLoading(false);
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'), function () {
                        form.recordData = responseMessage.data;
                        form.createOrEdit = 'edit';
                        form.setValue(responseMessage.data);
                        var impressiondistributeconfig = top.Ext.getCmp('tabs').getComponent('jobconfig/impressiondistributeconfig_edit');
                        impressiondistributeconfig.setTitle(i18n.getKey('edit') + i18n.getKey('distribute') + i18n.getKey('config'));
                    });
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                JSSetLoading(false);
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
    },
    /**
     * 获取到impressionTemplateConfig
     */
    getJobImpressionConfig: function (jobConfigId, async) {
        var result = null;
        var url = composingPath + 'api/jobImpressionConfigs?page=1&limit=23&filter=' + Ext.JSON.encode([{
            "name": "jobConfigId",
            "type": "number",
            "value": jobConfigId
        }]);
        Ext.Ajax.request({
            url: encodeURI(url),
            method: 'GET',
            async: Ext.isEmpty(async) ? false : async,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    result = responseMessage.data.content[0];
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        return result;
    },
    /**
     * 新建时，选择是否合并和，选择对应的selectImpressionTemplateConfig进行新建
     */
    selectImpressionTemplateConfig: function (grid, jobImpressionConfig, jobConfigId, jobDistributeConfigId) {
        var impressions = Ext.clone(jobImpressionConfig.impressions);
        for (var i = 0; i < grid.store.getCount(); i++) {
            var record = grid.store.getAt(i);
            for (var j = 0; j < impressions.length; j++) {
                if (record.get('impressionConfigId') == impressions[j]._id) {
                    impressions.splice(j, 1);
                    j--;
                }
            }
        }
        if (impressions.length == 0) {
            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('所有大版已配置了分发配置'));
            return;
        }
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            constrain: true,
            title: i18n.getKey('选择大版模板'),
            items: [
                {
                    xtype: 'form',
                    border: false,
                    itemId: 'form',
                    defaults: {
                        margin: 10,
                        allowBlank: false
                    },
                    items: [
                        /*   {
                               name: 'clazz',
                               xtype: 'combo',
                               editable: false,
                               fieldLabel: i18n.getKey('clazz'),
                               itemId: 'clazz',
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
                                   ]

                               })
                           },*/
                        {
                            name: 'ImpressionTemplateConfig',
                            xtype: 'gridcombo',
                            itemId: 'ImpressionTemplateConfig',
                            fieldLabel: i18n.getKey('大版模板'),
                            multiSelect: false,
                            displayField: 'name',
                            valueField: '_id',
                            isComboQuery: true,
                            matchFieldWidth: false,
                            store: Ext.create('Ext.data.Store', {
                                fields: [
                                    {
                                        name: 'sheets',
                                        value: 'array'
                                    },
                                    {
                                        name: 'name',
                                        value: 'string'
                                    },
                                    {
                                        name: '_id',
                                        value: 'string'
                                    }
                                ],
                                data: impressions
                            }),
                            editable: false,
                            gridCfg: {
                                width: 450,
                                columns: [
                                    {
                                        dataIndex: '_id',
                                        flex: 1,
                                        text: '大版模板',
                                        renderer: function (value, madate, record) {
                                            return record.get('name') + '(' + value + ')';
                                        }
                                    }
                                ],
                                /*
                                                                listeners: {
                                                                    afterrender: function (grid) {
                                                                        grid.headerCt.hide();
                                                                    }
                                                                }
                                */
                            }
                        }
                    ]
                }
            ],
            bbar: [
                '->',
                {
                    text: i18n.getKey('nextStep'),
                    iconCls: 'icon_next_step',
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        var form = win.getComponent('form');
                        if (form.isValid()) {
                            /*
                                                        var clazz = form.getComponent('clazz').getValue();
                            */
                            var impressionTemplateConfig = form.getComponent('ImpressionTemplateConfig').getArrayValue();
                            JSOpen({
                                id: 'jobconfig/impressiondistributeconfig_edit',
                                url: path + 'partials/compose/jobconfig/impressiondistributeconfig/editv2.html' +
                                    /* '?clazz=' + clazz +*/
                                    '?impressionId=' + impressionTemplateConfig._id +
                                    '&jobConfigId=' + jobConfigId +
                                    '&jobDistributeConfigId=' + jobDistributeConfigId,
                                title: i18n.getKey('create') + i18n.getKey('分发') + i18n.getKey('config'),
                                refresh: true
                            })
                            win.close();
                        }
                    }
                },
                {
                    text: i18n.getKey('cancel'),
                    iconCls: 'icon_cancel',
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        win.close()
                    }
                }
            ]
        });
        win.show();
    },
    /**
     * 当没该jobConfig对应的记录时，自动新建一条新的空配置
     */
    createNewJobDistributeConfig: function (jobConfigId, async) {
        var result = null;
        Ext.Ajax.request({
            url: composingPath + 'api/jobDistributeConfigs',
            method: 'POST',
            async: Ext.isEmpty(async) ? false : async,
            jsonData: {
                jobConfigId: jobConfigId,
                impressions: [],
                clazz: 'com.qpp.impression.distribute.domain.JobDistributeConfig'
            },
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    result = responseMessage.data;
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        return result;


    },
    /**
     * 查看已经配置的sheet分发配置列表
     * @param data
     * @param impression
     */
    checkSheetsDistributeConfig: function (data, impression) {
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            width: 1200,
            height: 600,
            maximizable: true,
            autoScroll: true,
            constrain: true,
            title: i18n.getKey('sheets分发配置'),
            items: []
        });
        for (var i = 0; i < impression.sheets.length; i++) {
            var sheet = impression.sheets[i];
            var sheetData = data[i];
            var fieldset = win.add({
                xtype: 'sheetdistributeconfigfieldsetv2',
                legendItemConfig: {},
                margin: '10 50 10 50',
                width: '100%',
                data: sheetData,
                name: sheet.name,
                readOnly: true,
                title: sheet.name,
                collapsed: false,//初始时收缩状态
            });
            // fieldset.setReadOnly(true);
        }
        win.show()
    },
    checkSheetsDistributeConfigV2: function (data, impression) {
        var controller = this;
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            width: 1200,
            height: 600,
            maximizable: true,
            autoScroll: true,
            constrain: true,
            title: i18n.getKey('sheets分发配置'),
            items: []
        });
        /*    for (var i = 0; i < impression.sheets.length; i++) {
                var sheet = impression.sheets[i];
                var sheetData = data[i];
                var fieldset = win.add({
                    xtype: 'sheetdistributeconfigfieldset',
                    margin: '10 50 10 50',
                    width: '100%',
                    data: sheetData,
                    name: sheet.name,
                    readOnly: true,
                    title: sheet.name,
                    collapsed: false,//初始时收缩状态
                    impressionSheetTemplateConfig: sheet
                });
                fieldset.setReadOnly(true);
            }*/
        var unMergeData = [];
        for (var i = 0; i < data.length; i++) {
            var item = data[i];
            if (item.clazz == 'com.qpp.impression.distribute.domain.MergeSheetDistributeConfig') {//分组
                controller.addGroupFieldSet(win, 'merge', impression, item);
            } else {
                unMergeData.push(item);
            }
        }
        if (unMergeData.length > 0) {
            // var sheetContainer = form.getComponent('distributeConfigs');
            controller.addGroupFieldSet(win, 'unMerge', impression, {
                sheets: unMergeData
            });
        }
        win.show()
    },
    /**
     *
     */
    checkSheetsConfig: function (data) {
        var me = this;
        console.log(data);
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            constrain: true,
            height: 600,
            width: 1400,
            layout: 'fit',
            bodyStyle: 'overflow-x:hidden;overflow-y:auto',
            title: i18n.getKey('查看sheet:' + data.name + '模板配置'),
            items: [
                {
                    xtype: 'sheetfieldset',
                    minHeight: 150,
                    data: data,//渲染后赋值
                    title: data ? data.name : ('sheet' + me.items.items.length),
                    collapsed: false,//初始时收缩状态
                    collapsible: true
                }
            ]
        });
        win.show();
    },
    addGroup: function (form) {
        var sheetContainer = form.getComponent('sheets');
        var impressionData = form.impressionData;
        var win = Ext.create('Ext.window.Window', {
            title: i18n.getKey('group') + i18n.getKey('info'),
            modal: true,
            constrain: true,
            width: 450,
            layout: 'fit',
            items: [
                {
                    xtype: 'errorstrickform',
                    defaults: {
                        margin: '5 25 10 25',
                        width: 400
                    },
                    items: [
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
                            xtype: 'textfield',
                            allowBlank: true,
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
                    ]
                }
            ],
            bbar: [
                '->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    iconCls: 'icon_agree',
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        var form = win.items.items[0];
                        if (form.isValid()) {

                        }
                        sheetContainer.add({
                            xtype: 'sheetdistributegroupfieldset'
                        })
                        win.close();
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('cancel'),
                    iconCls: 'icon_cancel',
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        win.close();
                    }
                }
            ]
        });
        win.show();
    },
    /**
     * 选择一个sheet进行添加
     * @param sheetContainer
     * @param fieldSet
     * @param impressionTemplateConfig
     * @param model single/multi
     */
    selectSheet: function (sheetContainer, fieldSet, impressionTemplateConfig, model) {
        var addedSheetIds = [];
        //遍历已经添加的配置，找出已经添加的sheet配置id
        for (var i = 0; i < sheetContainer.items.items.length; i++) {
            var groupFieldSet = sheetContainer.items.items[i];
            for (var j = 0; j < groupFieldSet.items.items.length; j++) {
                var item = groupFieldSet.items.items[j];
                if (item.itemId != 'groupInfo') {
                    addedSheetIds = addedSheetIds.concat(item.impressionSheetConfigIds);
                }
            }
        }
        var optionalSheetConfigs = [];
        for (var i = 0; i < impressionTemplateConfig.sheets.length; i++) {
            var sheetConfig = impressionTemplateConfig.sheets[i];
            if (!Ext.Array.contains(addedSheetIds, sheetConfig._id)) {
                optionalSheetConfigs.push(sheetConfig);
            }
        }
        var title = i18n.getKey('sheet') + i18n.getKey('列表');
        if (model == 'multi') {
            optionalSheetConfigs = optionalSheetConfigs.filter(item => {
                return !Ext.isEmpty(item.conditionDTO)
            });
            title += '<font color="red"> （多sheet一组的情况下,只有配置了条件的sheet配置可供选择）</font>'
        }
        var win = Ext.create('Ext.window.Window', {
            title: title,
            modal: true,
            constrain: true,
            width: 850,
            height: 500,
            layout: 'fit',
            items: [
                {
                    xtype: 'grid',
                    selType: model == 'single' ? 'rowmodel' : 'checkboxmodel',
                    store: {
                        xtype: 'store',
                        fields: [
                            'code',
                            'contentSortOrderType',
                            'emptyPlaceHolderFillStrategy',
                            'fillStrategy',
                            'impressionSheetArea',
                            'machineNo',
                            'name',
                            'sortOrder',
                            'type',
                            '_id',
                            'conditionDTO',
                            'condition'
                        ],
                        data: optionalSheetConfigs
                    },
                    columns: [
                        {
                            dataIndex: '_id',
                            text: i18n.getKey('id')
                        },
                        {
                            dataIndex: 'name',
                            text: i18n.getKey('name')
                        },
                        {
                            dataIndex: 'type',
                            text: i18n.getKey('type')
                        },
                        {
                            dataIndex: 'machineNo',
                            text: i18n.getKey('机器号')
                        }, {
                            dataIndex: 'fillStrategy',
                            text: i18n.getKey('fillStrategy')
                        },
                        {
                            dataIndex: 'code',
                            flex: 1,
                            text: i18n.getKey('code')
                        },
                        {
                            dataIndex: 'conditionDTO',
                            flex: 1,
                            minWidth: 150,
                            text: i18n.getKey('condition'),
                            xtype: 'componentcolumn',
                            renderer: function (value, metaData, record) {
                                var contextData = CGP.compose.jobconfig.view.jobimpressionconfig.config.Config.contextData;
                                if (value) {
                                    return {
                                        xtype: 'button',
                                        text: '查看条件',
                                        handler: function () {
                                            var win = Ext.create('Ext.window.Window', {
                                                layout: 'fit',
                                                modal: true,
                                                height: 350,
                                                title: i18n.getKey('check') + i18n.getKey('condition'),
                                                items: [{
                                                    xtype: 'conditionfieldcontainer',
                                                    readOnly: true,
                                                    width: 800,
                                                    fieldLabel: null,
                                                    margin: '0 5 0 5',
                                                    checkOnly: true,
                                                    contentData: contextData,
                                                    rawData: value,
                                                    listeners: {
                                                        afterrender: function (form) {
                                                            var field = this;
                                                            field.setValue(value);
                                                        }
                                                    }
                                                }]
                                            })
                                            win.show();
                                        }
                                    }
                                } else {
                                    return '';
                                }
                            }
                        }
                    ]
                }
            ],
            bbar: [
                '->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    iconCls: 'icon_agree',
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        var grid = win.items.items[0];
                        var selections = grid.getSelectionModel().getSelection();
                        var impressionSheetConfigIds = [];
                        var title = [];
                        if (selections.length > 0) {
                            for (var i = 0; i < selections.length; i++) {
                                var impressionSheetConfig = selections[i].raw;
                                impressionSheetConfigIds.push(impressionSheetConfig._id)
                                title.push(impressionSheetConfig.name || impressionSheetConfig._id);
                            }
                            fieldSet.add({
                                xtype: 'sheetdistributeconfigfieldsetv2',
                                width: '100%',
                                type: fieldSet.type,
                                name: title.toString(),
                                title: title.toString(),
                                impressionSheetConfigIds: impressionSheetConfigIds,
                            });
                            win.close();
                        }
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('cancel'),
                    iconCls: 'icon_cancel',
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        win.close();
                    }
                }
            ]
        });
        win.show();
    },
    /**
     * 添加分组
     * @param sheetContainer
     * @param mergeType
     * @param data
     */
    addGroupFieldSet: function (sheetContainer, mergeType, impressionData, data) {
        var title = null;
        if (mergeType == 'merge') {
            var index = 1;
            for (var i = 0; i < sheetContainer.items.items.length; i++) {
                var item = sheetContainer.items.items[i];
                if (item.type == 'merge') {
                    index++;
                }
            }
            title = "<font style= ' color:green;font-weight: bold'>" + i18n.getKey('合并分发配置(分组' + index + ')') + '</font>';
        } else {
            title = "<font style= ' color:green;font-weight: bold'>" + i18n.getKey('非合并分发配置') + '</font>';
        }
        sheetContainer.add({
            title: title,
            xtype: 'sheetdistributegroupfieldset',
            type: mergeType,
            data: data,
            impressionData: impressionData
        })
    },
})
