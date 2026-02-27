/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.define('CGP.attributechange.controller.Controller', {
    id: JSGetQueryString('id'),

    // 修改
    editQuery: function (url, jsonData, isEdit, attributeVersionId) {
        var data = [],
            method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequest(url, method, false, jsonData, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, true, attributeVersionId);
        return data
    },

    // 查询
    getQuery: function (url) {
        var data = [];

        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, false);
        return data;
    },

    // 删除
    deleteQuery: function (url, callBack) {
        JSAjaxRequest(url, 'DELETE', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    callBack && callBack()
                }
            }
        }, true)
    },

    // 获取url
    getUrl: function (author, params) {
        const id = params?.id;
        var urlGather = {
            mainUrl: 'api/colors',
            addPart: 'addPart',
            deletePart: 'deletePart',
            selectPart: 'selectPart' + id,
            deletePartGrid: 'deletePartGrid' + id
        }
        return adminPath + urlGather[author];
    },

    // 异步修改存在加载动画
    asyncEditQuery: function (url, jsonData, isEdit, callFn, hideMsg, attributeVersionId) {
        var method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';


        JSAjaxRequest(url, method, true, jsonData, !hideMsg && i18n.getKey(successMsg), callFn, true, attributeVersionId);
    },

    // 过滤属性版本的get请求
    getAttributeVersionQuery: function (url, attributeVersionId) {
        var data = [];

        JSAjaxRequestForAttributeVersion(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, false, attributeVersionId);
        return data;
    },

    // 过滤属性版本的edit请求
    editAttributeVersionQuery: function (url, jsonData, isEdit, attributeVersionId) {
        var data = [],
            method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequestForAttributeVersion(url, method, false, jsonData, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, true, attributeVersionId);
        return data
    },

    // 过滤属性版本的edit请求异步
    asyncEditAttributeVersionQuery: function (url, jsonData, isEdit, callFn, hideMsg, attributeVersionId) {
        var method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';


        JSAjaxRequestForAttributeVersion(url, method, true, jsonData, !hideMsg && i18n.getKey(successMsg), callFn, true, attributeVersionId);
    },

    createAudioInfo: function (title, values) {
        const formItem = [];
        values.forEach((item, index) => {
            const newIndex = index + 1;
            formItem.push(
                {
                    xtype: 'displayfield',
                    name: newIndex,
                    itemId: newIndex,
                    value: `${item}`
                }
            )
        })

        Ext.create('CGP.attributechange.view.CreateWindow', {
            title: i18n.getKey(title),
            formConfig: {
                layout: {
                    type: 'table',
                    columns: 2
                },
                items: formItem
            },
            bbarConfig: {
                saveBtnCfg: {
                    text: i18n.getKey('确认'),
                    width: 100,
                    handler: function (btn) {
                        var me = btn.ownerCt.ownerCt,
                            form = me.getComponent('form'),
                            formValue = form.getValue();

                        if (form.isValid()) {
                            me.close();
                        }
                    }
                },
                cancelBtnCfg: {
                    hidden: true
                }
            }
        }).show()
    },

    // 转换时间格式
    getEndTime: function (time) {
        if (!time) {
            return '未查询到信息 '
        }
        return Ext.Date.format(new Date(+time), 'Y/m/d G:i:s')
    },

    // 还原功能
    createRecoverWin: function (id) {
        const controller = this;
        Ext.create('CGP.attributechange.view.CreateWindow', {
            title: i18n.getKey('还原'),
            width: 350,
            formConfig: {
                width: '100%',
                margin: '15 0 15 0',
                border: false,
                layout: {
                    type: 'vbox',
                    align: 'center',
                    pack: 'center'
                },
                items: [
                    {
                        xtype: 'displayfield',
                        itemId: 'displayfield',
                        value: `确认恢复成修改操作前的版本?`
                    },
                    {
                        xtype: 'atag_displayfield',
                        itemId: 'attributeLogic',
                        value: '<a href="#" style="color: #551aa9">查看操作前版本</a>',
                        margin: '0 5 0 10',
                        tooltip: '查看_操作前版本',
                        clickHandler: function () {
                            var me = this;

                        }
                    },
                ]
            },
            bbarConfig: {
                saveBtnCfg: {
                    text: i18n.getKey('确认并保存'),
                    width: 100,
                    handler: function (btn) {
                        var me = btn.ownerCt.ownerCt,
                            form = me.getComponent('form'),
                            formValue = form.getValue(),
                            url = `${adminPath}api/configConflictRecords/${id}/rollback`
                        ;

                        if (form.isValid()) {
                            // 待请求
                            /* controller.asyncEditQuery(url, formValue, false, function (require, success, response) {
                                 if (success) {
                                     var responseText = Ext.JSON.decode(response.responseText);
                                     if (responseText.success) {
                                         console.log(1)
                                     }
                                 }
                             })*/
                            me.close();
                        }
                    }
                }
            }
        }).show()
    },

    // 修改审核描述
    createAuditDescription: function (id, value, store) {
        const controller = this;
        Ext.create('CGP.attributechange.view.CreateWindow', {
            title: i18n.getKey('修改_审核描述'),
            width: 500,
            height: 250,
            formConfig: {
                width: '100%',
                border: false,
                layout: 'fit',
                items: [
                    {
                        xtype: 'textarea',
                        itemId: 'description',
                        name: 'description',
                        allowBlank: true,
                        border: false,
                        margin: 0,
                        emptyText: '请输入审核描述!',
                        value: value
                    },
                ]
            },
            bbarConfig: {
                saveBtnCfg: {
                    text: i18n.getKey('保存'),
                    handler: function (btn) {
                        var me = btn.ownerCt.ownerCt,
                            form = me.getComponent('form'),
                            formValue = form.getValue(),
                            url = `${adminPath}api/attrsModifyOperations/${id}`
                        ;

                        if (form.isValid()) {
                            controller.asyncEditQuery(url, formValue, true, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        store.load();
                                    }
                                }
                            })
                            me.close();
                        }
                    }
                }
            }
        }).show()
    },

    getLatestData: function (productId, versionedAttributeId) {
        var controller = this,
            latestUrl = adminPath + `api/attrsModifyOperations/latest?productId=${productId}&versionedAttributeId=${versionedAttributeId}`;

        return controller.getQuery(latestUrl);
    },

    // 确认提交属性修改
    createInfluencePrompt: function (record, callFn) {
        var controller = this,
            {displayName, attributeId, productId, versionedAttributeId} = record,
            displayNameText = JSCreateFont('green', true, displayName),
            jumpText = JSCreateFont('green', true, '跳转至_影响列表', 15),
            promptInfo = `属性${displayNameText}的更改若对属性相关配置造成影响将${jumpText},是否确认保存修改!`,
            isSolveError = false;

        Ext.create('CGP.attributechange.view.CreateWindow', {
            title: i18n.getKey('提示'),
            width: 600,
            formConfig: {
                layout: 'vbox',
                items: [
                    {
                        xtype: 'displayfield',
                        name: 'promptInfo',
                        itemId: 'promptInfo',
                        value: promptInfo
                    },
                ]
            },
            bbarConfig: {
                saveBtnCfg: {
                    text: i18n.getKey('确认并保存'),
                    width: 100,
                    handler: function (btn) {
                        var me = btn.ownerCt.ownerCt,
                            form = me.getComponent('form'),
                            formValue = form.getValue(),
                            result = Ext.Object.merge(formValue);

                        if (form.isValid()) {
                            callFn();
                            me.close();
                            // 如果直接进入跳转 会导致入口页渲染出现问题

                            var latestData = controller.getLatestData(productId, versionedAttributeId);

                            if (latestData) {
                                JSSetLoading(true);
                                setTimeout(() => {
                                    JSOpen({
                                        id: 'debug_detailed',
                                        url: path + 'partials/attributechange/debugDetailed.html' +
                                            '?type=submit' +
                                            '&productId=' + productId +
                                            '&attributeId=' + attributeId +
                                            '&versionedAttributeId=' + versionedAttributeId,
                                        title: i18n.getKey(`查看_影响列表`),
                                        refresh: true
                                    })
                                    JSSetLoading(false);
                                }, 1000)
                            }
                        }
                    }
                }
            }
        }).show();
    },

    openAttributeSingleWayRegulationVersion2: function (productId, mappingId, mappingClazz, activeTab, attributeVersionId = '') {
        JSOpen({
            id: 'singleWayAttributePropertyRelevanceConfigVersion2',
            url: path + "partials/product/singlewayattributepropertyrelevanceconfigversion2/main.html" +
                '?productId=' + productId +
                '&attributeVersionId=' + attributeVersionId +
                '&mappingId=' + mappingId +
                '&mappingClazz=' + mappingClazz +
                '&activeTab=' + activeTab,
            title: i18n.getKey('singleWayAttributeRegulationConfig') + '(' + i18n.getKey('product') + ':' + productId + ')',
            refresh: true
        });
    },

    productConfig: function (productId, productType, configurableProductId, attributeVersionId = '') {
        var controller = this;
        var isLock = JSCheckProductIsLock(productId);
        Ext.Ajax.request({
            url: adminPath + 'api/productConfigs/products/' + productId,
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var response = Ext.JSON.decode(res.responseText);
                var success = response.success;
                var productConfigId = response.data.id;
                if (success == true) {
                    function openProductTab(productId, productConfigId, productType) {
                        JSOpen({
                            id: 'productconfig_' + productId,
                            url: path + "partials/product/productconfig/productconfig.html" +
                                "?productId=" + productId +
                                '&productConfigId=' + productConfigId +
                                '&productType=' + productType +
                                '&isLock=' + isLock +
                                '&attributeVersionId=' + attributeVersionId +
                                '&configurableProductId=' + (configurableProductId ? configurableProductId : ''),
                            title: i18n.getKey('product') + i18n.getKey('config') +
                                '(' + i18n.getKey('productCode') + ':' + productId + ')' +
                                (attributeVersionId ? ('(' + i18n.getKey('属性版本') + ':' + attributeVersionId + ')') : ''),
                            refresh: true
                        });
                    }

                    if (productConfigId != null) {
                        openProductTab(productId, productConfigId, productType)
                    } else {
                        Ext.Msg.confirm('提示', '产品配置为空，是否创建？', callback);

                        function callback(id) {
                            if (id === 'yes') {
                                Ext.Ajax.request({
                                    url: adminPath + 'api/productConfigs/products/' + productId,
                                    method: 'POST',
                                    jsonData: {},
                                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                                    success: function (resp) {
                                        var response = Ext.JSON.decode(resp.responseText);
                                        var success = response.success;
                                        if (success) {
                                            var productConfigId = response.data.id;
                                            openProductTab(productId, productConfigId, productType)
                                        } else {
                                            Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                                        }
                                    },
                                    failure: function (resp) {
                                        var response = Ext.JSON.decode(resp.responseText);
                                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                                    }
                                })
                            } else {
                                window.close();
                            }
                        }
                    }
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        })

    },
})