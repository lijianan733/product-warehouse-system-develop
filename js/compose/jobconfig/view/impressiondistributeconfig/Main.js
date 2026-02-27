/**
 * Created by nan on 2020/7/14.
 * 分发配置，
 * 配置大版配置中的sheet最终的分发
 */
Ext.Loader.syncRequire([
    'CGP.compose.jobconfig.view.impressiondistributeconfig.view.SheetDistributeConfigFieldSetV2',
    'CGP.compose.jobconfig.view.impressiondistributeconfig.model.ImpressionDistributeConfigModel',
    'CGP.compose.jobconfig.view.impressiondistributeconfig.config.Config',
    'CGP.compose.jobconfig.view.jobimpressionconfig.view.SheetFieldSet',
    'CGP.compose.jobconfig.view.impressiondistributeconfig.view.SheetDistributeGroupFieldSet',
    'CGP.compose.jobconfig.view.impressiondistributeconfig.view.SheetDistributeConfigFieldSetV2',
    'CGP.compose.jobconfig.view.impressiondistributeconfig.view.MultiLanguageFieldV2'
]);
Ext.onReady(function () {
    var controller = Ext.create('CGP.compose.jobconfig.view.impressiondistributeconfig.controller.Controller');
    var jobConfigId = JSGetQueryString('jobConfigId');
    var jobImpressionConfig = controller.getJobImpressionConfig(jobConfigId, false);
    var jobDistributeConfigId = null;
    var jobDistributeConfigStore = Ext.create('CGP.compose.jobconfig.view.impressiondistributeconfig.store.JobDistributeConfigStore', {
        params: {
            filter: Ext.JSON.encode([{
                name: 'jobConfigId',
                type: 'number',
                value: jobConfigId
            }])
        },
        listeners: {
            load: function (store, records) {
                if (records.length == 0) {
                    //新建一空白记录
                    var jobDistributeConfig = controller.createNewJobDistributeConfig(jobConfigId);
                    jobDistributeConfigId = jobDistributeConfig._id;
                } else {
                    //读取记录
                    var record = records[0];
                    jobDistributeConfigId = record.get('_id');
                }
                console.log(jobDistributeConfigId)
                locationStore.getProxy().url = composingPath + 'api/jobDistributeConfigs/' + jobDistributeConfigId + '/impressionDistributeConfigs';
                locationStore.load();
            }
        }
    });
    var locationStore = Ext.create('CGP.compose.jobconfig.view.impressiondistributeconfig.store.ImpressionDistributeConfigStore', {
        autoLoad: false,
    });
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('impressiondistributeconfig'),
        block: 'compose/jobconfig/impressiondistributeconfig',
        editPage: 'edit.html',
        tbarCfg: {
            btnCreate: {
                text: i18n.getKey('add'),
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    if (jobImpressionConfig) {
                        //现在新建的只能是新的模式的
                        controller.selectImpressionTemplateConfig(grid, jobImpressionConfig, jobConfigId, jobDistributeConfigId)

                    } else {
                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('请先配置大版配置,后重新进入该界面'));
                    }
                }
            }
        },
        gridCfg: {
            //store.js
            store: locationStore,
            editActionHandler: function (grid, rowIndex, colIndex, view, event, record, dom) {//编辑按钮的操作
                var clazz = record.get('clazz');
                var impressionTemplateId = record.get('impressionConfigId');
                if (clazz == 'com.qpp.impression.distribute.domain.V2ImpressionDistributeConfig') {
                    //新的数据
                    JSOpen({
                        id: 'jobconfig/impressiondistributeconfig_edit',
                        url: path + 'partials/compose/jobconfig/impressiondistributeconfig/editv2.html' +
                            '?impressionId=' + impressionTemplateId +
                            '&recordId=' + record.get('_id') +
                            '&jobConfigId=' + jobConfigId +
                            '&jobDistributeConfigId=' + jobDistributeConfigId,
                        title: i18n.getKey('edit') + i18n.getKey('分发') + i18n.getKey('config') + '(' + record.get('_id') + ')',
                        refresh: true
                    })
                } else {
                    //旧的数据
                    JSOpen({
                        id: 'jobconfig/impressiondistributeconfig_edit',
                        url: path + 'partials/compose/jobconfig/impressiondistributeconfig/edit.html' +
                            '?clazz=' + clazz +
                            '&impressionId=' + impressionTemplateId +
                            '&recordId=' + record.get('_id') +
                            '&jobConfigId=' + jobConfigId +
                            '&jobDistributeConfigId=' + jobDistributeConfigId,
                        title: i18n.getKey('edit') + i18n.getKey('分发') + i18n.getKey('config') + '(' + record.get('_id') + ')',
                        refresh: true
                    })
                }
            },
            frame: false,
            columnDefaults: {
                tdCls: 'vertical-middle',
                autoSizeColumn: true,
                sortable: false,
                width: 200,
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    width: 90,
                    dataIndex: '_id',
                    itemId: 'id',
                },
                {
                    text: i18n.getKey('大版信息'),
                    dataIndex: 'impressionConfigId',
                    itemId: 'impressionInfo',
                    renderer: function (value, madate, record) {
                        for (var i = 0; i < jobImpressionConfig.impressions.length; i++) {
                            var impression = jobImpressionConfig.impressions[i];
                            if (value == impression._id) {
                                return '编号：' + impression._id + ',<br>' + '名称：' + impression.name;
                            }
                        }
                    }
                },
                {
                    text: i18n.getKey('大版sheets分发配置'),
                    dataIndex: 'impressionConfigId',
                    itemId: 'impressionConfigId',
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        if (!Ext.isEmpty(value)) {
                            metadata.tdAttr = 'data-qtip="查看sheet配置"';
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>查看</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            var impression = null;
                                            for (var i = 0; i < jobImpressionConfig.impressions.length; i++) {
                                                var item = jobImpressionConfig.impressions[i];
                                                if (value == item._id) {
                                                    impression = item;
                                                }
                                            }
                                            var clazz = record.get('clazz');
                                            if (clazz == 'com.qpp.impression.distribute.domain.V2ImpressionDistributeConfig') {
                                                controller.checkSheetsDistributeConfigV2(record.get('distributeConfigs'), impression);
                                            } else {
                                                controller.checkSheetsDistributeConfig(record.get('sheets'), impression);
                                            }
                                        });
                                    }
                                }
                            };
                        }
                    }
                },
                {
                    text: i18n.getKey('type'),
                    dataIndex: 'mergeType',
                    itemId: 'mergeType',
                },
                {
                    text: i18n.getKey('合页方式'),
                    dataIndex: 'mergeType',
                    itemId: 'mergeType',
                },
                {
                    text: i18n.getKey('出版文件类型'),
                    dataIndex: 'format',
                    itemId: 'format',
                },
                {
                    text: i18n.getKey('directory'),
                    dataIndex: 'directory',
                    itemId: 'directory',
                },
                {
                    text: i18n.getKey('fileNameSuffix'),
                    dataIndex: 'fileNameSuffix',
                    flex: 1,
                    itemId: 'fileNameSuffix',
                    renderer: function (value, medate, record) {
                        return '<div style="white-space:normal;word-wrap:break-word; overflow:hidden;">' + value + '</div>'
                    }
                },

            ]
        },
        filterCfg: {
            hidden: true,
            items: [
                {
                    id: 'idSearchField',
                    name: '_id',
                    xtype: 'numberfield',
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                }
            ]
        }
    });
})

