/**
 * @Description:
 * @author nan
 * @date 2022/11/23
 */
Ext.Loader.syncRequire([
    'CGP.product.view.syncproduct.LocalProductStore',
    'CGP.common.backgroundtask.BackgroundTask',
    'CGP.productattributeversion.view.AttributeVersionGridCombo'
])
Ext.define('CGP.product.view.syncproduct.SyncProductWin', {
    extend: 'Ext.window.Window',
    title: i18n.getKey('syncProduct'),
    modal: true,
    border: false,
    maximizable: true,
    autoScroll: true,
    autoShow: true,
    layout: 'fit',
    orderId: null,
    controller: null,
    singleProduct: false,//是否只是同步单个产品
    productList: null,//产品列表
    backgroundTask: null,//进度条组件实例
    width: 1200,
    height: 650,
    bbar: {
        xtype: 'bottomtoolbar',
        lastStepBtnCfg: {
            hidden: true,
            disabled: false,
            iconCls: 'icon_help',
            text: '同步内容说明',
            handler: function (btn) {
                var url = ``;
                window.open(url, 'new', null, null);
            }
        },
        saveBtnCfg: {
            width: 120,
            text: i18n.getKey('提交同步任务'),
            handler: function (btn) {
                var win = btn.ownerCt.ownerCt;
                var form = win.getComponent('form');
                if (form.isValid()) {
                    var data = form.getValue();
                    var selecteds = data.productIds;
                    if (selecteds.length < 1) {
                        Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('至少选中一个产品同步'));
                        return false;
                    }
                    //统计属性版本信息
                    data.productIdToVersionedIdsMap = {};
                    data.productIds.map(function (item) {
                        data.productIdToVersionedIdsMap[item] = [];
                    });
                    if (win.attributeVersions) {
                        for (var i in win.attributeVersions) {
                            win.attributeVersions[i].map(function (item) {
                                data.productIdToVersionedIdsMap[i].push(Number(item._id));
                            });
                        }
                    }

                    //默认是true
                    data.isSyncSaleInfo = true;
                    console.log(data, win.attributeVersions);
                    if (data.otherSyncConfig) {
                        //向.cn同步数据
                        data.isSyncSaleInfo = data.otherSyncConfig.isSyncSaleInfo;
                        //同步产品，不同产品下的sku产品
                        data.productSync = {
                            withSku: false,
                        }
                        //向.cn网站同步数据时，自动同步排版配置中的排版模板
                        data.composingSync = {
                            "configData": false,
                            "template": true,//同步排版模板
                            "isStrictValidate": true
                        };
                    }
                    win.backgroundTask.show();
                    win.syncProducts(data);
                    win.backgroundTask.menu.zIndexManager.sendToBack(win.backgroundTask.menu);
                    win.close();
                }
            }
        }
    },
    /**
     *  根据环境确定可以选择的目标环境
     */
    filterTargetEnv: function () {
        var me = this;
        var targetEnv = [
            {name: '开发测试', value: 'dev'},
            {name: '内部测试', value: 'test'},
            {name: '功能测试', value: 'feat_test'},
            {name: '微软云', value: 'azure_prod'},
            //.cn  cn_dev, cn_test, cn_prod
            {name: '开发测试.cn', value: 'cn_dev'},
            {name: '内部测试.cn', value: 'cn_test'},
            {name: '微软云.cn', value: 'cn_prod'}
        ];
        Ext.Array.each(targetEnv, function (item, index) {
            if (item.value == window.env) {
                targetEnv.splice(index, 1);
                return false;
            }
        });
        return targetEnv;
    },
    syncProducts: function (data) {
        var me = this;
        var targetEnv = data.targetEnv;

        // 源是非.cn 目标是.cn
        if (data.targetEnv.indexOf('cn') != -1 && JSJudgeEnv() != 'pop_print') {
            //.cn环境的同步

        } else {
            //普通环境的同步
            if (Ext.isEmpty(data.productSync) && Ext.isEmpty(data.composingSync) && Ext.isEmpty(data.mmuInfoSync)) {
                Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('无需要同步内容'));
                return;
            }
        }
        //同步产品
        if (data.productSync) {
            var buildTaskFun = function (successHandler) {
                var task = this;
                var jsonData = Ext.Object.merge({
                    isSyncBaseInfo: true,
                    comment: data.comment,
                    targetEnv: targetEnv,
                    productIds: data.productIds,
                    userId: data.userId,
                }, data);
                var ajaxObject = {
                    builderTaskUrl: adminPath + 'api/productSync?withSku=' + data.productSync.withSku,
                    queryProcessUrl: adminPath + 'api/productSyncProgresses/{taskId}',
                    jsonData: jsonData,
                    method: 'POST',
                    async: true,
                    successMsg: false,
                }
                JSAjaxRequest(ajaxObject.builderTaskUrl, ajaxObject.method, ajaxObject.async, ajaxObject.jsonData, ajaxObject.successMsg, function (require, success, response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    if (success && responseMessage.success) {
                        var syncProgressId = responseMessage.data;
                        var queryProcessUrl = ajaxObject.queryProcessUrl.replace('{taskId}', syncProgressId);
                        successHandler(syncProgressId, queryProcessUrl);
                    } else {
                        task.status = 'failure';
                        task.rate = 0;
                        task.result = responseMessage;
                        task.result.failureDesc = task.result.data.message;
                        task.fireEvent('statuschange', task, task.status, task);
                    }
                });
            };
            me.builderTask(buildTaskFun, '同步产品(' + data.productIds.toString() + ')配置');
        }
        //同步排版资料
        if (data.composingSync) {
            var url = '';
            if (data.composingSync.configData && data.composingSync.template) {//配置数据+模板同步
                url = composingPath + 'api/composingInfos/sync/async' +
                    '?syncEnvironment=' + targetEnv +
                    '&isStrictValidate=' + (data.composingSync.isStrictValidate);
            } else if (data.composingSync.configData) {//配置数据同步
                url = composingPath + 'api/composingInfos/sync/async/configs' +
                    '?syncEnvironment=' + targetEnv;
            } else if (data.composingSync.template) {//模板同步
                url = composingPath + 'api/composingInfos/sync/async/templates' +
                    '?syncEnvironment=' + targetEnv +
                    '&isStrictValidate=' + (data.isStrictValidate ? 'true' : 'false');
            }
            //如果是同步到.cn 且源是非.cn环境
            if (data.targetEnv.indexOf('cn') != -1 && JSJudgeEnv() != 'pop_print') {
                url = JSSetUrlParams(url, 'platform', 'pop_print');
            }
            if (url) {
                var buildTaskFun2 = function (handler) {
                    var task = this;
                    JSAjaxRequest(url, 'POST', true, data.productIds, false, function (require, success, response) {
                        var responseMessage = Ext.JSON.decode(response.responseText);
                        if (success && responseMessage.success) {
                            var syncProgressId = responseMessage.data;
                            var url = composingPath + 'api/composingInfos/sync/progress?id=' + syncProgressId;
                            handler(syncProgressId, url);
                        } else {
                            task.status = 'failure';
                            task.rate = 0;
                            task.result = responseMessage;
                            task.result.failureDesc = task.result.data.message;
                            task.fireEvent('statuschange', task, task.status, task);
                        }
                    })
                };
                me.builderTask(buildTaskFun2, '同步产品(' + data.productIds.toString() + ')排版相关配置');
            }
        }
        //同步产品生产物料信息
        if (data.mmuInfoSync) {
            //只支持单产品
            var products = data.productIds;
            var buildTaskFun = function (successHandler) {
                var task = this;
                var jsonData = products;
                var ajaxObject = {
                    builderTaskUrl: preApiPath + `api/product/mmts/information/sync/async?syncEnvironment=${targetEnv}`,
                    queryProcessUrl: preApiPath + 'api/material/info/sync/progress/{taskId}',
                    jsonData: jsonData,
                    method: 'POST',
                    async: true,
                    successMsg: false,
                }
                JSAjaxRequest(ajaxObject.builderTaskUrl, ajaxObject.method, ajaxObject.async, ajaxObject.jsonData, ajaxObject.successMsg, function (require, success, response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    if (success && responseMessage.success) {
                        var syncProgressId = responseMessage.data;
                        var queryProcessUrl = ajaxObject.queryProcessUrl.replace('{taskId}', syncProgressId);
                        successHandler(syncProgressId, queryProcessUrl);
                    } else {
                        task.status = 'failure';
                        task.rate = 0;
                        task.result = responseMessage;
                        task.result.failureDesc = task.result.data.message;
                        task.fireEvent('statuschange', task, task.status, task);
                    }
                });
            };
            me.builderTask(buildTaskFun, '同步(' + products.toString() + ')生产物料信息配置');
        }


    },
    /**
     *
     * @param buildTaskFun 创建任务的程序
     * @param taskId
     * @param url
     * @param title
     */
    builderTask: function (buildTaskFun, title) {
        var me = this;
        var taskField = me.backgroundTask;
        var task = Ext.create('CGP.common.backgroundtask.Task', {
            result: null,//任务的结果信息
            taskId: JSGetUUID(),
            status: 'waiting',//任务状态，success failure waiting
            title: title,
            buildTask: buildTaskFun,//创建请求的方法
            updateProgress: function (url, callback) {
                var me = this;
                var count = 0;
                var timer = setInterval(function () {
                    JSAjaxRequest(url, 'GET', true, null, null, function (require, success, response) {
                        ++count;
                        if (success) {
                            var responseText = Ext.JSON.decode(response.responseText);
                            task.result = responseText.data;
                            callback(responseText.data, count, timer);
                        }
                    });
                }, 1000);
            },
        })
        taskField.addTask(task);
    },
    initComponent: function () {
        var me = this;
        var store = Ext.create('CGP.common.backgroundtask.store.BackgroundTaskStore', {
            data: [
                {
                    title: 'nantest',
                    count: 10,
                    requestConfig: {},
                    index: 1,
                    status: 'waiting',
                    taskDetail: {
                        rate: 0.50,
                        requireType: 'multi'
                    },
                    idArray: []
                }
            ]
        });
        me.store = Ext.create('CGP.product.view.syncproduct.LocalProductStore', {
            data: me.productList
        });
        me.store.load();
        me.targetEnv = me.filterTargetEnv();
        var user = Ext.util.Cookies.get("user");
        user = Ext.JSON.decode(user);
        me.attributeVersions = {};
        me.items = [
            {
                xtype: 'errorstrickform',
                autoScroll: true,
                itemId: 'form',
                defaults: {
                    margin: '10px 25px',
                    width: '90%',
                },
                items: [
                    {
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('description'),
                        allowBlank: false,
                        width: 450,
                        name: 'comment'
                    },
                    {
                        xtype: 'combo',
                        width: 450,
                        fieldLabel: i18n.getKey('targetEnv'),
                        store: {
                            xtype: 'store',
                            fields: ['name', 'value'],
                            data: me.targetEnv
                        },
                        value: 'dev',
                        name: 'targetEnv',
                        editable: false,
                        allowBlank: false,
                        valueField: 'value',
                        displayField: 'name',
                        listeners: {
                            change: function (field, newValue, oldValue) {
                                var productSync = field.ownerCt.getComponent('productSync');
                                var composingSync = field.ownerCt.getComponent('composingSync');
                                var mmuInfoSync = field.ownerCt.getComponent('mmuInfoSync');
                                var otherSyncConfig = field.ownerCt.getComponent('otherSyncConfig');
                                if (newValue?.indexOf('cn') != -1 && JSJudgeEnv() != 'pop_print') {
                                    otherSyncConfig.show();
                                    mmuInfoSync.hide();
                                    composingSync.hide();
                                    productSync.hide();

                                    otherSyncConfig.setDisabled(false);
                                    mmuInfoSync.setDisabled(true);
                                    composingSync.setDisabled(true);
                                    productSync.setDisabled(true);
                                } else {
                                    otherSyncConfig.hide();
                                    mmuInfoSync.show();
                                    composingSync.show();
                                    productSync.show();

                                    otherSyncConfig.setDisabled(true);
                                    mmuInfoSync.setDisabled(false);
                                    composingSync.setDisabled(false);
                                    productSync.setDisabled(false);
                                }
                                /*   if (newValue == 'feat_test') {
                                       otherSyncConfig.show();
                                       otherSyncConfig.setDisabled(false);
                                   }*/
                            }
                        }
                    },
                    {
                        xtype: 'hiddenfield',
                        name: 'userId',
                        value: user.userId
                    },
                    {
                        xtype: 'gridfieldextendcontainer',
                        fieldLabel: i18n.getKey('product'),
                        width: '100%',
                        allowBlank: true,
                        labelAlign: 'top',
                        minHeight: 100,
                        maxHeight: 350,
                        valueType: 'id',//规定了获取值的方式，id，idRef,默认
                        name: 'productIds',
                        gridConfig: {
                            simpleSelect: true,
                            menuDisabled: false,
                            store: me.store,
                            width: '100%',
                            selModel: Ext.create("Ext.selection.CheckboxModel", {
                                checkOnly: true,
                                injectCheckbox: 0,//checkbox位于哪一列，默认值为0
                                mode: "multi",//multi,simple,single；默认为多选multi
                                allowDeselect: true,//如果值true，并且mode值为单选（single）时，可以通过点击checkbox取消对其的选择
                            }),
                            columns: [
                                {
                                    xtype: 'actioncolumn',
                                    itemId: 'actioncolumn',
                                    sortable: false,
                                    resizable: false,
                                    menuDisabled: true,
                                    width: 45,
                                    items: [
                                        {
                                            iconCls: 'icon_remove icon_margin',
                                            itemId: 'actionremove',
                                            tooltip: 'Remove',
                                            handler: function (view, rowIndex, colIndex) {
                                                var store = view.getStore();
                                                store.removeAt(rowIndex);
                                            }
                                        }
                                    ]
                                },
                                {
                                    text: i18n.getKey('id'),
                                    dataIndex: 'id',
                                    sortable: false,
                                    menuDisabled: true,
                                    width: 100

                                },
                                {
                                    dataIndex: 'name',
                                    text: i18n.getKey('name'),
                                    width: 250,
                                    sortable: false,

                                },
                                {
                                    dataIndex: 'type',
                                    text: i18n.getKey('type'),
                                    minWidth: 150,
                                    sortable: false,

                                },
                                {
                                    xtype: 'componentcolumn',
                                    text: '需同步的属性版本',
                                    flex: 1,
                                    dataIndex: 'attributeVersions',
                                    sortable: false,
                                    renderer: function (value, metaData, record) {
                                        var productId = record.get('id');
                                        var arr = value;
                                        return {
                                            xtype: 'attribute_version_gridcombo',
                                            productId: record.get('id'),
                                            allowBlank: true,
                                            haveReset: true,
                                            multiSelect: true,
                                            flex: 1,
                                            valueType: 'idReference',//recordData,idReference,id为可选的值类型
                                            emptyText: '不指定属性版本代表同步整个产品',
                                            listeners: {
                                                change: function (field, newValue, oldValue) {
                                                    var arr = field.getArrayValue();
                                                    me.attributeVersions[productId] = arr;
                                                    record.beginEdit();
                                                    record.set('attributeVersions', arr);
                                                    record.endEdit(true);
                                                },
                                                afterrender: function () {
                                                    var me = this;
                                                    setTimeout(function () {
                                                        me.setValue(arr);
                                                    }, 150)
                                                }
                                            },
                                        }
                                    }
                                },
                            ],
                            listeners: {
                                afterrender: function (grid) {
                                    grid.getSelectionModel().selectAll();
                                },
                                beforedeselect: function () {
                                    return false;
                                }
                            }
                        },
                    },
                    {
                        xtype: 'uxfieldset',
                        title: '<font color="green" style="font-weight: bolder;" >同步产品配置</font>',
                        name: 'productSync',
                        itemId: 'productSync',
                        defaults: {
                            width: '100%',
                            margin: '5 5',
                            labelWidth: 150
                        },
                        legendItemConfig: {
                            disabledBtn: {
                                hidden: false,
                                disabled: false,
                                isUsable: true,//初始化时，是否是禁用
                            },
                        },
                        items: [
                            {
                                xtype: 'radiogroup',
                                fieldLabel: i18n.getKey('同时同步可配置产品下的SKU产品'),
                                itemId: 'withSku',
                                name: 'withSku',
                                vertical: false,
                                width: 400,
                                margin: '5px 5px 25px 5px',
                                defaults: {
                                    width: 100
                                },
                                items: [
                                    {
                                        boxLabel: i18n.getKey('true'),
                                        name: 'withSku',
                                        inputValue: true,
                                        itemId: 'true',
                                    },
                                    {
                                        boxLabel: i18n.getKey('false'),
                                        name: 'withSku',
                                        inputValue: false,
                                        checked: true,
                                        itemId: 'false',
                                    }
                                ]
                            },
                        ]
                    },
                    {
                        xtype: 'uxfieldset',
                        title: '<font color="green" style="font-weight: bolder;">同步排版相关配置</font>',
                        name: 'composingSync',
                        itemId: 'composingSync',
                        defaults: {
                            labelWidth: 150,
                            width: 400
                        },
                        legendItemConfig: {
                            disabledBtn: {
                                hidden: false,
                                disabled: false,
                                isUsable: false,//初始化时，是否是禁用
                            },
                        },
                        items: [
                            {
                                xtype: 'checkboxfield',
                                name: 'configData',
                                fieldLabel: i18n.getKey('sync') + i18n.getKey('compose') + i18n.getKey('configValue'),
                                inputValue: true,
                            },
                            {
                                xtype: 'checkboxfield',
                                fieldLabel: i18n.getKey('sync') + i18n.getKey('compose') + i18n.getKey('template'),
                                name: 'template',
                                inputValue: true,
                            },
                            {
                                xtype: 'radiogroup',
                                fieldLabel: i18n.getKey('校验目标环境排版模板'),
                                itemId: 'isStrictValidate',
                                name: 'isStrictValidate',
                                vertical: false,
                                tipInfo: JSTransformHtml('<font color="red">校验目标环境的排版模板是否比需要同步的排版模板的修改时间晚</font>'),
                                items: [
                                    {
                                        boxLabel: i18n.getKey('true'),
                                        name: 'isStrictValidate',
                                        inputValue: true,
                                        checked: true,
                                        width: 100
                                    },
                                    {
                                        boxLabel: i18n.getKey('false'),
                                        name: 'isStrictValidate',
                                        inputValue: false,
                                        width: 100
                                    }
                                ]
                            },
                        ]
                    },
                    {
                        xtype: 'uxfieldset',
                        title: '<font color="green" style="font-weight: bolder;">同步生产物料信息</font>',
                        name: 'mmuInfoSync',
                        itemId: 'mmuInfoSync',
                        defaults: {
                            width: 400
                        },
                        legendItemConfig: {
                            disabledBtn: {
                                hidden: false,
                                disabled: false,
                                isUsable: false,//初始化时，是否是禁用
                            },
                        },
                        items: [
                            {
                                xtype: 'displayfield',
                                name: 'description',
                                itemId: 'description',
                                fieldLabel: i18n.getKey('说明'),
                                value: '同步生产物料相关信息'
                            }
                        ]
                    },
                    {
                        xtype: 'uxfieldset',
                        title: '<font color="green" style="font-weight: bolder;">同步产品(.CN)</font>',
                        name: 'otherSyncConfig',
                        itemId: 'otherSyncConfig',
                        defaults: {
                            width: 400,
                            margin: '5 25'
                        },
                        diyGetValue: function () {
                            var me = this;
                            var data = me.getValue();
                            console.log(data);
                            return data;
                        },
                        disabled: true,
                        hidden: true,
                        items: [
                            {
                                xtype: 'radiogroup',
                                fieldLabel: i18n.getKey('同步销售相关配置'),
                                itemId: 'isSyncSaleInfo',
                                name: 'isSyncSaleInfo',
                                vertical: false,
                                tipInfo: JSTransformHtml('<font color="red"></font>'),
                                items: [
                                    {
                                        boxLabel: i18n.getKey('true'),
                                        name: 'isSyncSaleInfo',
                                        inputValue: true,
                                        width: 100
                                    },
                                    {
                                        boxLabel: i18n.getKey('false'),
                                        name: 'isSyncSaleInfo',
                                        inputValue: false,
                                        checked: true,
                                        width: 100
                                    }
                                ]
                            },
                            /*{
                                xtype: 'radiogroup',
                                fieldLabel: i18n.getKey('同步产品基本配置'),
                                itemId: 'isSyncBaseInfo',
                                name: 'isSyncBaseInfo',
                                vertical: false,
                                tipInfo: JSTransformHtml('<font color="red"></font>'),
                                items: [
                                    {
                                        boxLabel: i18n.getKey('true'),
                                        name: 'isSyncBaseInfo',
                                        inputValue: true,
                                        checked: true,
                                        width: 100
                                    },
                                    {
                                        boxLabel: i18n.getKey('false'),
                                        name: 'isSyncBaseInfo',
                                        inputValue: false,
                                        width: 100
                                    }
                                ]
                            },*/
                            {
                                xtype: 'displayfield',
                                name: 'description',
                                itemId: 'description',
                                fieldLabel: i18n.getKey('说明'),
                                value:

                                    '<font color="red">该项只在.com往.cn的网站同步数据时可选择配置.</font><br>' /*+
                                    '<font color="green">启用该项，同步功能会同步一些产品上的基础配置;不启用该项,同步功能只同步指定属性版本的配置;</font>'*/
                            }
                        ]
                    },

                ],
            }
        ];
        me.callParent();
    }
});
