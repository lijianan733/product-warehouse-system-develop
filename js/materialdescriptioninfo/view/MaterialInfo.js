/**
 * @author xiu
 * @date 2023/4/24
 */
Ext.Loader.syncRequire([
    'CGP.materialdescriptioninfo.view.ValueTemplate'
])
Ext.define('CGP.materialdescriptioninfo.view.MaterialInfo', {
    extend: "Ext.ux.form.ErrorStrickForm",
    autoScroll: true,
    scroll: 'vertical',
    layout: {
        type: 'border'
    },
    border: 0,
    bodyStyle: {
        padding: '0'
    },
    defaults: {
        labelWidth: 120,
        width: "100%"
    },
    data: null,
    path: null,
    dataId: null,
    queryId: null,
    selectId: null,
    initData: null,
    isMaterial: null,
    materialId: null,
    isJumpPage: true,
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.textparameter.controller.Controller');
        var materialdescriptioninfoController = Ext.create('CGP.materialdescriptioninfo.controller.Controller');
        me.tbar = [
            {
                text: i18n.getKey('save'),
                itemId: 'save',
                iconCls: 'icon_save',
                postCount: 0,
                isDelete: true,
                handler: function (btn, event, isMessageText = true) {
                    var eidtForm = btn.ownerCt.ownerCt;
                    var isTrue = true;
                    var infoIndex = [];
                    eidtForm.isJumpPage = false;
                    if (eidtForm.isValid()) {
                        var data = eidtForm.getValue();
                        if (me.isMaterial) {
                            var descId = me.dataId ? '/' + me.dataId : '',
                                materialId = me.materialId,
                                method = ((me.dataId || btn.postCount) &&　btn.isDelete) ? 'PUT' : 'POST',
                                successMsg = i18n.getKey('saveSuccess'),
                                postUrl = adminPath + 'api/materialDesc/' + materialId,
                                putUrl = postUrl + descId,
                                url = method === 'POST' ? postUrl : putUrl,
                                customizeDesc = data.customizeDesc;


                            data.materialPath = me.path;
                            customizeDesc.forEach((item, index) => {
                                var mappingRules = item.mappingRules;
                                if (!mappingRules?.length) {
                                    isTrue = false;
                                    infoIndex.push(index + 1)
                                }
                            });

                            if (data?.customizeDesc.length || data?.description?.expression?.expression) {
                                !data?.description?.expression?.expression && delete data.description
                                if (isTrue) {
                                    eidtForm.isJumpPage = true;
                                    JSAjaxRequest(url, method, true, data, isMessageText && successMsg, function (require, success, response) {
                                        if (success) {
                                            var responseMessage = Ext.JSON.decode(response.responseText);
                                            // post后改完put请求
                                            if (responseMessage.success) {
                                                // 更新用于对比新旧数据的初始数据
                                                eidtForm.initData = data;
                                                method === 'POST' && btn.postCount++;
                                                me.dataId = responseMessage?.data.id || '';
                                                btn.isDelete = true;
                                                console.log(responseMessage);
                                            }
                                        }
                                    }, true)
                                } else {
                                    Ext.Msg.alert(i18n.getKey('prompt'), '信息变量表格中第 ' + infoIndex.join(',') + ' 项的值不允许为空');
                                }
                            } else {
                                // 填写为空时删除该物料
                                eidtForm.isJumpPage = true;
                                // 防止不存在时删除与连续删除两次
                                if (descId &&　btn.isDelete) {
                                    JSAjaxRequest(putUrl, 'DELETE', true, null, successMsg, function (require, success, response) {
                                        if (success) {
                                            var responseMessage = Ext.JSON.decode(response.responseText);
                                            if (responseMessage.success) {
                                                eidtForm.initData = data;
                                                btn.postCount = 0;
                                                btn.isDelete = false;
                                            }
                                        }
                                    }, true)
                                } else {
                                    Ext.Msg.alert(i18n.getKey('prompt'), '请填写信息');
                                }
                            }
                        } else {
                            //product模式 编辑与新增
                            var bomId = JSGetQueryString('bomId'),
                                queryData = materialdescriptioninfoController.queryProductDescriptionInfo(bomId) || {
                                    clazz: "com.qpp.cgp.domain.product.materialdescription.ProductMaterialDescription",
                                    bom: {
                                        "id": bomId,
                                    },
                                    materialDescription: []
                                },
                                queryId = queryData?._id || me.queryId || '',
                                materialDescription = queryData?.materialDescription,
                                url = adminPath + 'api/ProductMaterialDescription/' + queryId,
                                method = queryId ? 'PUT' : 'POST',
                                successMsg = queryId ? i18n.getKey('saveSuccess') : i18n.getKey('addsuccessful');

                            // product模式不需要id
                            delete data.id;
                            data.materialPath = me.path;

                            // 由于product模式的变量参数是本地store 找到对应路径的数据并删除替换
                            materialDescription && materialDescription.forEach((item, index) => {
                                var materialPath = item.materialPath;
                                // 如果找到拥有对应路径的就删掉 实现编辑 没有找到就实现新增
                                (materialPath === me.path) && queryData.materialDescription.splice(index, 1);
                            })
                            //判断值模板与参数是否为空 为空不添加该物料内容
                            if (data?.customizeDesc.length || data?.description?.expression?.expression) {
                                !data?.description?.expression?.expression && delete data.description
                                queryData.materialDescription.push(data);
                            }
                            // 判断每一项物料参数中的值是否为空 并获取是哪一项为空 验证提交时的参数值是否为空
                            queryData.materialDescription.forEach((dataItem) => {
                                var customizeDesc = dataItem.customizeDesc;
                                customizeDesc.forEach((item, index) => {
                                    var mappingRules = item.mappingRules;
                                    if (!mappingRules?.length) {
                                        isTrue = false;
                                        infoIndex.push(index + 1)
                                    }
                                });
                            })
                            if (isTrue) {
                                eidtForm.isJumpPage = true;
                                JSAjaxRequest(url, method, true, queryData, isMessageText && successMsg, function (require, success, response) {
                                    if (success) {
                                        var responseText = Ext.JSON.decode(response.responseText);
                                        if (responseText.success) {
                                            // 更新用于对比新旧数据的初始数据
                                            eidtForm.initData = data;
                                            method === 'POST' && btn.postCount++;
                                            me.queryId = responseText?.data._id || '';
                                            console.log(responseText);
                                        }
                                    }
                                }, true)
                            } else {
                                Ext.Msg.alert(i18n.getKey('prompt'), '信息变量表格中第 ' + infoIndex.join(',') + ' 项的值不允许为空')
                            }
                        }
                    }
                }
            },
        ]
        me.items = [
            {
                region: 'north',
                xtype: 'errorstrickform',
                itemId: 'baseForm',
                height: 250,
                items: [
                    {
                        xtype: 'numberfield',
                        itemId: 'sort',
                        name: 'sort',
                        hidden: true,
                        value: 0,
                        fieldLabel: i18n.getKey('sort')
                    },
                    {
                        xtype: 'textfield',
                        itemId: 'materialPath',
                        name: 'materialPath',
                        hidden: true,
                        value: me.path,
                        fieldLabel: i18n.getKey('materialPath')
                    },
                    {
                        xtype: 'valuetemplate',
                        itemId: 'description',
                        name: 'description',
                        materialId: me.materialId,
                        selectId: me.selectId,
                        path: me.path
                    }
                ]
            },
            {
                region: 'west',
                xtype: 'errorstrickform',
                itemId: 'parameterForm',
                header: false,
                useArrows: true,
                collapsible: true,
                title: i18n.getKey('info') + i18n.getKey('variable'),
                width: 360,
                layout: 'fit',
                items: [
                    Ext.create('CGP.materialdescriptioninfo.view.ParameterGrid', {
                        itemId: 'parameterGrid',
                        name: 'customizeDesc',
                        labelAlign: 'top',
                        width: 358,
                        flex: 1,
                        region: 'west',
                        autoScroll: true,
                        listeners: {
                            select: function (selectModel, record, index) {
                                var me = this,
                                    form = me.ownerCt.ownerCt,
                                    valueForm = form.getComponent('valueForm'),
                                    valueGrid = valueForm.getComponent('valueGrid');

                                controller.selectType = record.data.valueType;
                                valueGrid.refreshData(record.getData().mappingRules, record);
                            },
                        }
                    }),
                ],
                /*isValid: function () {
                    var me = this,
                        isValid = true,
                        item = me.items.items[0];

                    if (item.rendered && !item.allowBlank && item.isValid() === false) {
                        isValid = false;
                        item.setBodyStyle({
                            borderColor: '#cf4c35'
                        })
                    }
                    return isValid;
                }*/
            },
            {
                region: 'center',
                xtype: 'errorstrickform',
                itemId: 'valueForm',
                title: i18n.getKey('values'),
                header: false,
                autoScroll: true,
                flex: 1,
                bodyStyle: 'padding-top:0px',
                layout: 'fit',
                items: [
                    Ext.create('CGP.materialdescriptioninfo.view.ValueGrid', {
                        itemId: 'valueGrid',
                        labelAlign: 'top',
                        flex: 1,
                        region: 'center',
                        controller: controller,
                        env: JSGetQueryString('productId') ? 'product' : 'material'
                    })
                ]
            }
        ];
        me.callParent();
        // 物料模式根据id判断是否有值 产品模式直接传
        if (me.dataId || !me.isMaterial) {
            me.setValue(me.data);
        }

    },
    isValid: function () {
        var me = this, isValid = true,
            items = me.items.items;
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            if (item.isValid && !item.isValid()) {
                isValid = false;
                break;
            }
        }
        return isValid;
    },
    setValue: function (data) {
        var me = this,
            items = me.items.items;
        for (var i = 0; i < items.length; i++) {
            var itemForms = items[i];
            for (var j = 0; j < itemForms.items.items.length; j++) {
                var item = itemForms.items.items[j];

                if (!item.submitValue) {
                    continue;
                }

                if (item.diySetValue) {
                    item.diySetValue(data[item.getName()]);
                } else {
                    item.setValue(data[item.getName()]);
                }
            }
        }
    },
    getValue: function () {
        var me = this,
            data = {},
            items = me.items.items;
        for (var i = 0; i < items.length; i++) {
            var itemForms = items[i];
            for (var j = 0; j < itemForms.items.items.length; j++) {
                var item = itemForms.items.items[j];
                if (!item.submitValue) {
                    continue;
                }
                if (item.diyGetValue) {
                    data[item.getName()] = item.diyGetValue();
                } else {
                    data[item.getName()] = item.getValue();
                }
            }
        }
        return data;
    }
})
