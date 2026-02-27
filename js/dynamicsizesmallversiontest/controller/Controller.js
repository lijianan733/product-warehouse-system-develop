/**
 * @author xiu
 * @date 2024/1/31
 */
Ext.define('CGP.dynamicsizesmallversiontest.controller.Controller', {
    id: JSGetQueryString('id'),

    //修改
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

    //查询
    getQuery: function (url, attributeVersionId) {
        var data = [];

        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, false, attributeVersionId);
        return data;
    },

    //删除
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

    //获取url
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

    //异步修改存在加载动画
    asyncEditQuery: function (url, jsonData, isEdit, callFn, Msg, showMask) {
        var method = isEdit ? 'PUT' : 'POST';

        JSAjaxRequest(url, method, true, jsonData, Msg, callFn, showMask, {
            timeout: 300000 //超时时间3分钟
        });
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

    // 过滤属性版本的edit请求
    asyncEditAttributeVersionQuery: function (url, jsonData, isEdit, callFn, hideMsg, attributeVersionId) {
        var method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';


        JSAjaxRequestForAttributeVersion(url, method, true, jsonData, !hideMsg && i18n.getKey(successMsg), callFn, true, attributeVersionId);
    },

    //导出Excel表
    exportExcelGrid: function (url, data, text) {
        var x = new XMLHttpRequest();

        JSSetLoading(true);
        x.open("POST", url, true);
        x.setRequestHeader('Content-Type', 'application/json');
        x.setRequestHeader('Access-Control-Allow-Origin', '*');
        x.setRequestHeader('Authorization', 'Bearer ' + Ext.util.Cookies.get('token'));
        x.responseType = 'blob';
        x.onload = function (e) {
            if (x.status == 200) {
                const blob = new Blob([x.response], {type: x.response.type});
                var url = window.URL.createObjectURL(blob)
                var a = document.createElement('a');
                JSSetLoading(false);
                a.href = url;
                a.download = text;
                a.click();
            } else {
                JSSetLoading(false);
                Ext.Msg.alert(i18n.getKey('prompt'), '网络请求错误')
            }
        }
        x.send(Ext.encode(data));
    },

    // 数组去重
    arrayDeduplication: function (array) {
        return [...new Set(array)];
    },

    // 获取可用参数
    getParameter: function (data, originName) {
        var result = [];
        data.forEach(item => {
            var {name, isIntermediateVariable} = item;
            if (originName !== name && !isIntermediateVariable) {
                result.push(name);
            }
        })
        return result;
    },

    // 创建添加计算规则窗口
    createAddRule: function (parameters, parentComp, btnId) {
        const {minCheckExpression, maxCheckExpression} = parentComp,
            title = (btnId === 'addMinRule' ? '最小计算规则' : '最大计算规则');

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey(`添加_${title}`),
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 10 5 10',
                    },
                    layout: 'hbox',
                    items: [
                        {
                            xtype: 'textarea',
                            fieldLabel: i18n.getKey(title),
                            name: 'checkExpression',
                            itemId: 'checkExpression',
                            width: 400,
                            emptyText: i18n.getKey(title),
                            listeners: {
                                afterrender: function (comp) {
                                    var checkExpression = (btnId === 'addMinRule' ? minCheckExpression : maxCheckExpression);
                                    if (checkExpression) {
                                        comp.setValue(checkExpression);
                                    }
                                }
                            }
                        },
                        {
                            xtype: 'fieldcontainer',
                            name: 'container',
                            itemId: 'container',
                            layout: 'vbox',
                            defaults: {
                                margin: '5 0 5 0',
                            },
                            setParameters: function (data) {
                                const me = this,
                                    form = me.ownerCt,
                                    result = [],
                                    parameters = me.getComponent('parameters');

                                data.forEach(item => {
                                    result.push({
                                        text: item,
                                        itemId: item,
                                        handler: function (btn) {
                                            const checkExpression = form.getComponent('checkExpression'),
                                                checkExpressionValue = checkExpression.getValue();

                                            checkExpression.setValue(checkExpressionValue + ` ${btn.text}`);
                                        }
                                    })
                                })

                                parameters.menu.add(result);
                            },
                            items: [
                                {
                                    xtype: 'button',
                                    text: i18n.getKey('可用参数'),
                                    itemId: 'parameters',
                                    menu: []
                                },
                            ],
                            listeners: {
                                afterrender: function (comp) {
                                    comp.setParameters([...new Set(parameters)]);
                                }
                            }
                        }
                    ]
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            checkExpression = form.getComponent('checkExpression'),
                            checkExpressionValue = checkExpression.getValue();

                        if (form.isValid()) {

                            if (btnId === 'addMinRule') {
                                parentComp.minCheckExpression = checkExpressionValue;
                            } else {
                                parentComp.maxCheckExpression = checkExpressionValue;
                            }

                            parentComp.changeAddRuleIcon(btnId);
                            win.close();
                        }
                    }
                }
            },
        }).show();

    },

    isCancelled: false, // 添加一个取消标志
    getAsyncTestResult: function (url, Msg, startCallBack, finishedCallBack, failedCallBack) {
        var controller = this;

        controller.asyncEditQuery(url, null, false, function (require, success, response) {
            if (controller.isCancelled) return; // 如果已取消，则退出

            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    var {
                        status,
                        results,
                        errorMessage
                    } = responseText.data;

                    var statusGather = {
                        FINISHED: function () {
                            finishedCallBack && finishedCallBack(results);
                            startCallBack(false);
                        },
                        FAILED: function () {
                            failedCallBack && failedCallBack(errorMessage);
                            Ext.Msg.alert('提示', errorMessage);
                            startCallBack(false);
                        },
                        RUNNING: function () {
                            setTimeout(() => {
                                if (!controller.isCancelled) { // 检查是否已取消
                                    controller.getAsyncTestResult(url, false, startCallBack, finishedCallBack, failedCallBack);
                                }
                            }, 10000);
                        },
                    }

                    startCallBack(true);
                    statusGather[status]();
                }
            }
        }, Msg, false);
    }
})