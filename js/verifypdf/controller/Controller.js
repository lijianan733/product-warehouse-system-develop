/**
 * @author xiu
 * @date 2025/2/11
 */
Ext.define('CGP.verifypdf.controller.Controller', {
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
    asyncEditQuery: function (url, jsonData, isEdit, callFn, hideMsg, otherConfig) {
        var method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';


        JSAjaxRequest(url, method, true, jsonData, !hideMsg && i18n.getKey(successMsg), callFn, true, otherConfig);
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

    createWindow: function (tools) {
        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('服务器文件上传'),
            width: 600,
            height: 300,
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 25 5 25',
                    },
                    items: [
                        {
                            xtype: 'textarea',
                            itemId: 'filePath',
                            name: 'filePath',
                            tipInfo: `支持类型: <br> <br>
                            文件名称: <br> a32c785a669c53055528f3c8ee61a0b4.pdf,<br>
                            653d36ddec1b4bc6c5434278572ad123.pdf<br><br>
                            目录地址: <br> static/pdfValidate/testFile/test_Pdf_A_1_A.pdf,<br>
                            static/pdfValidate/testFile/test_Pdf_A_1_B.pdf`,
                            width: 520,
                            height: 200,
                            fieldLabel: i18n.getKey('文件地址')
                        }
                    ],
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            result = form.getValues(),
                            {filePath} = result;

                        if (form.isValid()) {
                            var repeatValue = [];
                            var dataArray = tools.getValue() || [];
                            var newItems = filePath.split(',');

                            tools.suspendLayouts();
                            var newData = dataArray;
                            for (var i = 0; i < newItems.length; i++) {
                                var newItem = newItems[i];
                                if (!Ext.Array.contains(dataArray, newItem)) {
                                    newData.push(newItem);
                                } else {
                                    repeatValue.push(i18n.getKey(newItem));
                                }
                            }
                            if (!Ext.isEmpty(repeatValue)) {
                                Ext.Msg.alert(i18n.getKey('prompt'), repeatValue + '已存在,请不要重复添加')
                            }else{
                                tools.setSubmitValue(newData);
                                win.close();
                            }
                            tools.resumeLayouts();
                            tools.doLayout();
                        }
                    }
                }
            },
        }).show();
    }
})