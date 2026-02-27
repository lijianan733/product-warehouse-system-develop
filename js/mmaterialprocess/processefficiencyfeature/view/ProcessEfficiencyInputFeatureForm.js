/**
 * Created by nan on 2021/11/24
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.processinputdescription.store.ProcessInputDescriptionStore'
])
Ext.define('CGP.mmaterialprocess.processefficiencyfeature.view.ProcessEfficiencyInputFeatureForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.processefficiencyinputfeatureform',
    defaults: {
        margin: '5 25 5 45',
        width: 450,
        allowBlank: false
    },
    isValidForItems: true,
    initComponent: function () {
        var me = this;
        var processInputDescriptionStore = Ext.create('Ext.data.Store', {
            fields: [
                '_id',
                'description',
                'clazz'
            ],
            data: [],
            proxy: {
                type: 'pagingmemory'
            }
        });
        me.items = [
            {
                xtype: 'textfield',
                itemId: '_id',
                name: '_id',
                allowBlank: true,
                hidden: true,
                fieldLabel: i18n.getKey('_id')
            },
            {
                xtype: 'textfield',
                itemId: 'description',
                width: 500,
                name: 'description',
                fieldLabel: i18n.getKey('description')
            },
            {
                xtype: 'textfield',
                itemId: 'clazz',
                name: 'clazz',
                hidden: true,
                fieldLabel: i18n.getKey('type'),
                value: 'com.qpp.qris.eds.domain.efficiency.ProcessEfficiencyInputDescription',
            },
            {
                xtype: 'gridfieldhascomplementarydata',
                name: 'inputs',
                itemId: 'inputs',
                allowBlank: false,
                fieldLabel: i18n.getKey('processInputDescription'),
                width: 500,
                labelAlign: 'top',
                autoScroll: true,
                maxHeight: 350,
                minHeight: 100,
                winTitle: i18n.getKey('工序输入物料'),
                dataWindowCfg: {
                    width: 600,
                    height: 400,
                },
                searchGridCfg: {
                    gridCfg: {
                        editAction: false,
                        deleteAction: false,
                        storeCfg: {//配置store的所有参数，只是把创建store推后到新建弹窗时
                            autoLoad: true,
                            clazz: 'CGP.mmaterialprocess.processinputdescription.store.ProcessInputDescriptionStore',
                        },
                    },
                    filterCfg: {
                        header: false,
                        height: 80,
                        layout: {
                            type: 'table',
                            columns: 2
                        },
                        items: [
                            {
                                name: '_id',
                                xtype: 'textfield',
                                isLike: false,
                                fieldLabel: i18n.getKey('id'),
                                itemId: 'id'
                            },
                            {
                                name: 'description',
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('description'),
                                itemId: 'description'
                            },
                        ]
                    }
                },
                gridConfig: {
                    autoScroll: true,
                    loadMask: true,
                    store: processInputDescriptionStore,
                    bbar: {//底端的分页栏
                        xtype: 'pagingtoolbar',
                        store: processInputDescriptionStore,
                    },
                    columns: [
                        {
                            text: i18n.getKey('id'),
                            dataIndex: '_id',
                            width: 80,
                        },
                        {
                            text: i18n.getKey('description'),
                            dataIndex: 'description',
                            flex: 1,
                        },
                    ]
                },
                diySetValue: function (data) {
                    var me = this
                    data = data || [];
                    var idArr = [];
                    for (var i = 0; i < data.length; i++) {
                        idArr.push(data[i]._id);
                    }
                    if (data.length > 0) {
                        var url = mBomApiPath + 'api/processInputDescriptions?page=1&start=0&limit=25&filter=' +
                            '[{"name":"includeIds","value":"[' + idArr.toString() + ']","type":"string"}]';
                        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                me._grid.store.proxy.data = responseText.data.content;
                                me._grid.store.load();
                            }
                        });
                    }
                },
                diyGetValue: function () {
                    var me = this;
                    var data = me.getSubmitValue();
                    return data;

                }
            },
        ];
        me.callParent(arguments);
    }
})
