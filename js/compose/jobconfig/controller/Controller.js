/**
 * Created by nan on 2020/6/24.
 */
Ext.define('CGP.compose.jobconfig.controller.Controller', {
    /**
     * 编辑新建自定义的表达式
     * @param record
     * @param grid
     * @param gridField
     * @param defaultData
     */
    editDiyExpression: function (record, grid, gridField, defaultData) {
        var outBtn = grid.getDockedItems('toolbar[dock="top"]')[0].getComponent('add');
        var expressionValueStore = Ext.create('Ext.data.Store', {
            autoSync: true,
            fields: [
                {name: 'clazz', type: 'string'},
                {name: 'expression', type: 'string'},
                {name: 'expressionEngine', type: 'string', defaultValue: 'JavaScript'},
                {name: 'inputs', type: 'object'},
                {name: 'resultType', type: 'string'},
                {name: 'promptTemplate', type: 'string'},
                {name: 'min', type: 'object', defaultValue: undefined},
                {name: 'max', type: 'object', defaultValue: undefined},
                {name: 'regexTemplate', type: 'object', defaultValue: undefined}
            ],
            data: []
        })
        if (record) {
            var expressionValueStoreRecord = new expressionValueStore.model(record.getData().key);
            expressionValueStore.add(expressionValueStoreRecord);
        }
        var win = Ext.create('CGP.common.valueExV3.view.SetExpressionValueWindow', {
            expressionValueStore: expressionValueStore,//记录expressionValue的store
            isCanUseTemplate: false,//是否可以使用快捷的模板来创建function表达式
            saveHandler: function (btn) {
                var form = btn.ownerCt.ownerCt;
                var win = form.ownerCt;
                var validExpressionContainer = form.items.items[0];
                if (form.isValid()) {
                    var data = validExpressionContainer.getValidExpressionContainerValue();
                    if (data) {
                        console.log(data);
                        if (record) {
                            record.set('key', data);
                        } else {
                            grid.store.add({
                                clazz: defaultData.clazz,
                                display: defaultData.display,
                                key: data
                            });
                        }
                        outBtn.setDisabled(true);
                        gridField.expand();
                        win.close();
                    }
                }
            }
        });
        win.show();
    },
    /**
     * 查看自定义的表达式
     */
    checkDiyExpression: function (data) {

        var expressionValueStore = Ext.create('Ext.data.Store', {
            autoSync: true,
            fields: [
                {name: 'clazz', type: 'string'},
                {name: 'expression', type: 'string'},
                {name: 'expressionEngine', type: 'string', defaultValue: 'JavaScript'},
                {name: 'inputs', type: 'object'},
                {name: 'resultType', type: 'string'},
                {name: 'promptTemplate', type: 'string'},
                {name: 'min', type: 'object', defaultValue: undefined},
                {name: 'max', type: 'object', defaultValue: undefined},
                {name: 'regexTemplate', type: 'object', defaultValue: undefined}
            ],
            data: []
        });
        if (data) {
            var expressionValueStoreRecord = new expressionValueStore.model(data);
            expressionValueStore.add(expressionValueStoreRecord);
        }
        var win = Ext.create('CGP.common.valueExV3.view.SetExpressionValueWindow', {
            readOnly: true,
            expressionValueStore: expressionValueStore,//记录expressionValue的store
            isCanUseTemplate: false,//是否可以使用快捷的模板来创建function表达式
        });
        win.show();
    },
    /**
     *添加可选的page的弹窗
     */
    showAddPageConfigsWindow: function (excludeIds, grid) {
        var store = Ext.create('CGP.compose.pageconfig.store.PageConfigStore', {});
        var searchGrid = Ext.create('CGP.common.field.SearchGrid', {
            border: false,
            filterCfg: {
                height: 90,
                header: false,
                layout: {
                    type: 'table',
                    columns: 2
                },
                items: [
                    {
                        name: '_id',
                        xtype: 'numberfield',
                        fieldLabel: i18n.getKey('id'),
                        itemId: 'id',
                        hideTrigger: true,
                        isLike: false
                    },
                    {
                        name: 'name',
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('name'),
                        itemId: 'name',
                        isLike: false
                    },
                    {
                        name: 'format',
                        xtype: 'combo',
                        editable: false,
                        store: Ext.create('Ext.data.Store', {
                            fields: ['value', 'display'],
                            data: [{
                                value: 'SVG',
                                display: 'SVG'
                            }, {
                                value: 'PDF',
                                display: 'PDF'
                            }]
                        }),
                        displayField: 'display',
                        valueField: 'value',
                        fieldLabel: i18n.getKey('page输出格式'),
                        itemId: 'format'
                    },
                    {
                        name: 'excludeIds',
                        xtype: 'textfield',
                        isNumber: true,
                        hidden: true,
                        value: '[' + excludeIds.toString() + ']',
                        fieldLabel: i18n.getKey('excludeIds'),
                        itemId: 'excludeIds',
                        isLike: false
                    },
                ]
            },
            gridCfg: {
                store: store,
                selType: 'checkboxmodel',
                frame: false,
                columnDefaults: {
                    autoSizeColumn: true,
                    tdCls: 'vertical-middle',
                    width: 200
                },
                columns: [
                    {
                        text: i18n.getKey('id'),
                        dataIndex: '_id',
                        itemId: 'id',
                        width: 100
                    },
                    {
                        text: i18n.getKey('name'),
                        dataIndex: 'name',
                        itemId: 'name',
                        width: 200
                    }, {
                        text: 'page输出格式',
                        dataIndex: 'format',
                        itemId: 'format',
                        width: 120
                    },
                    {
                        text: '上下文',
                        dataIndex: 'context',
                        itemId: 'context',
                        xtype: 'componentcolumn',
                        renderer: function (value, metadata, record) {
                            metadata.tdAttr = 'data-qtip="查看上下文"';
                            if (Ext.isObject(value)) {
                                value = value._id;
                            }
                            if (value) {
                                return {
                                    xtype: 'displayfield',
                                    value: '<a href="#")>' + value + '</a>',
                                    listeners: {
                                        render: function (display) {
                                            var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                                            ela.on("click", function () {
                                                var controller = Ext.create('CGP.compose.pageconfigrttype.controller.Controller');
                                                controller.showRtTypeHierarchy(value);
                                            });
                                        }
                                    }
                                };
                            }
                        }
                    }
                ]
            }
        });
        var win = Ext.create('Ext.window.Window', {
            title: 'pageConfig',
            modal: true,
            constrain: true,
            items: [
                searchGrid
            ],
            bbar: [
                '->',
                {
                    xtype: 'button',
                    iconCls: 'icon_agree',
                    text: i18n.getKey('confirm'),
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        var searchGrid = win.items.items[0];
                        var selection = searchGrid.grid.selectedRecords.items;
                        for (var i = 0; i < selection.length; i++) {
                            grid.store.proxy.data.push(selection[i].raw);
                        }
                        grid.store.load();
                        win.close();

                    }
                },
                {
                    xtype: 'button',
                    iconCls: 'icon_cancel',
                    text: i18n.getKey('cancel'),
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
     * 添加或修改jobConfig
     */
    saveJobConfig: function (form, data) {
        var method = 'POST';
        form.el.mask();
        form.updateLayout();
        var url = composingPath + 'api/jobConfigs';
        if (form.createOrEdit == 'edit') {
            method = 'PUT';
            url = composingPath + 'api/jobConfigs/' + form.recordData._id;
        }
        Ext.Ajax.request({
            url: url,
            method: method,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: data,
            success: function (response) {
                form.el.unmask();
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'), function () {
                        form.recordData = responseMessage.data;
                        form.createOrEdit = 'edit';
                    });
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                form.el.unmask();
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
    },
    /**
     * 获取指定pageConfig的数据
     * @param data
     */
    getPageConfigs: function (data) {
        var result = null;
        var url = composingPath + 'api/pageConfigs?page=1&start=0&limit=25';
        url += '&filter=' + Ext.JSON.encode([{
            "name": "includeIds",
            "type": "number",
            "value": '[' + data.toString() + ']'
        }]);
        Ext.Ajax.request({
            url: encodeURI(url),
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: data,
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    result = responseMessage.data.content;
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        })
        return result;
    },
    getPageOrSignatureTypeConfig: function (jobConfigId, ids) {
        var url = composingPath + `api/jobConfigs/${jobConfigId}/pagesAndSignatureTypeConfigs`;
        var result = [];
        JSAjaxRequest(url, "GET", false, null, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    result = responseText.data;
                    result = result.filter(function (item) {
                        return Ext.Array.contains(ids, item._id);
                    });
                }
            }
        });
        return result;

    },
    /**
     * 添加子job的弹窗
     * @param excludeIds
     * @param grid
     */
    showAddJobConfigWindow: function (excludeIds, grid) {
        var store = Ext.create('CGP.compose.jobconfig.store.JobConfigStore', {});
        var searchGrid = Ext.create('CGP.common.field.SearchGrid', {
            border: false,
            filterCfg: {
                height: 90,
                header: false,
                layout: {
                    type: 'table',
                    columns: 3
                },
                items: [
                    {
                        id: 'idSearchField',
                        name: '_id',
                        xtype: 'numberfield',
                        hideTrigger: true,
                        fieldLabel: i18n.getKey('id'),
                        itemId: 'id'
                    },
                    {
                        id: 'name',
                        name: 'name',
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('name'),
                        itemId: 'name'
                    },
                    {
                        id: 'description',
                        name: 'description',
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('description'),
                        itemId: 'description'
                    },
                    {
                        name: 'isMixed',
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('是否混排'),
                        itemId: 'isMixed',
                        editable: false,
                        valueField: 'value',
                        displayField: 'display',
                        store: Ext.create('Ext.data.Store', {
                            fields: [
                                {
                                    name: 'value',
                                    type: 'boolean'
                                },
                                {
                                    name: 'display',
                                    type: 'string'
                                }
                            ],
                            data: [
                                {
                                    value: true,
                                    display: 'true'
                                },
                                {
                                    value: false,
                                    display: 'false'
                                }
                            ]
                        })
                    },
                    {
                        name: 'clazz',
                        xtype: 'textfield',
                        hidden: true,
                        isLike: false,
                        allowReset: false,
                        value: 'com.qpp.job.domain.config.SingleJobConfig',
                        fieldLabel: i18n.getKey('clazz'),
                        itemId: 'clazz'
                    },
                    {
                        name: 'excludeIds',
                        xtype: 'textfield',
                        hidden: true,
                        isNumber: true,
                        allowReset: false,
                        value: '[' + excludeIds.toString() + ']',
                        fieldLabel: i18n.getKey('excludeIds'),
                    },
                ]
            },
            gridCfg: {
                store: store,
                selType: 'checkboxmodel',
                frame: false,
                columnDefaults: {
                    autoSizeColumn: true,
                    tdCls: 'vertical-middle',
                    width: 200
                },
                columns: [
                    {
                        text: i18n.getKey('id'),
                        width: 90,
                        dataIndex: '_id',
                        itemId: 'id',
                    },
                    {
                        text: i18n.getKey('name'),
                        dataIndex: 'name',
                        width: 100,
                        itemId: 'name'
                    },
                    {
                        text: i18n.getKey('description'),
                        dataIndex: 'description',
                        width: 165,
                        itemId: 'description'
                    }, {
                        text: i18n.getKey('jobType'),
                        dataIndex: 'jobType',
                        itemId: 'jobType'
                    },
                    {

                        text: i18n.getKey('是否混排'),
                        dataIndex: 'isMixed',
                        flex: 1,
                        itemId: 'isMixed'
                    }
                ]
            }
        });
        var win = Ext.create('Ext.window.Window', {
            title: '可选JobConfig配置',
            modal: true,
            constrain: true,
            layout: 'fit',
            items: [
                searchGrid
            ],
            bbar: [
                '->',
                {
                    xtype: 'button',
                    iconCls: 'icon_agree',
                    text: i18n.getKey('confirm'),
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        var searchGrid = win.items.items[0];
                        var selection = searchGrid.grid.getSelectionModel().getSelection();
                        for (var i = 0; i < selection.length; i++) {
                            grid.store.proxy.data.push(selection[i].raw);
                        }
                        grid.store.load();
                        win.close();

                    }
                },
                {
                    xtype: 'button',
                    iconCls: 'icon_cancel',
                    text: i18n.getKey('cancel'),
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
     * 添加复制按钮
     * @param p
     */
    addCopyButton: function (p) {
        var grid = p.grid;
        var store = grid.store;
        var button = Ext.widget({
            xtype: 'button',
            text: i18n.getKey('copy') + i18n.getKey('config'),
            iconCls: 'icon_copy',
            handler: function () {
                var selectItems = grid.getSelectionModel().getSelection();
                if (selectItems.length == 0) {
                    Ext.Msg.alert(i18n.getKey('prompt'), '请选中需要复制的配置')
                    return;
                }
                Ext.Msg.confirm(i18n.getKey('prompt'), '是否复制选中的配置', function (conf) {
                    if (conf == 'yes') {
                        var newjobConfigs = [], index = 0;
                        Ext.Array.each(selectItems, function (item) {
                            var requestUrl = composingPath + 'api/jobConfigs/' + item.getId() + '/copy';
                            Ext.Ajax.request({
                                url: requestUrl,
                                method: 'POST',
                                headers: {
                                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                                },
                                success: function (response) {
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    if (responseMessage.success) {
                                        newjobConfigs.push(Ext.create('CGP.compose.jobconfig.model.JobConfigModel', responseMessage.data))
                                        if (index == selectItems.length - 1) {
                                            var resultData = selectItems.concat(newjobConfigs);
                                            Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('copy') + i18n.getKey('success') + i18n.getKey('show') + i18n.getKey('copyed+copy') + i18n.getKey('data'), function (confirm) {
                                                if (confirm == 'yes')
                                                    store.loadData(resultData, false);
                                            });
                                        }
                                    } else {
                                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                    }
                                },
                                failure: function (response) {
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                }
                            });
                        });
                    }
                })
            },
            width: 90
        })
        p.toolbar.add(button);
    }
})
