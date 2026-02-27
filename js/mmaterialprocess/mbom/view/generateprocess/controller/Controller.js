/**
 * Created by nan on 2019/5/17.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.generateprocess.controller.Controller', {
    searchTech: function () {
        var queries = [];
        var items = this.ownerCt.items.items;
        var store = this.ownerCt.ownerCt.getStore();
        var params = {};
        for (var i = 0; i < items.length; i++) {
            var query = {};
            if (items[i].xtype == 'button')
                continue;
            if (Ext.isEmpty(items[i].value))
                continue;
            query.name = items[i].name;
            if (!Ext.isEmpty(items[i].isLike) && !items[i].isLike) {
                query.value = items[i].getValue();
            } else if (Ext.isEmpty(items[i].isLike) || items[i].isLike) {
                query.value = '%' + items[i].getValue() + '%'
            }
            if (Ext.isNumber(query.value)) {
                query.type = 'number';
            } else {
                query.type = 'string';
            }
            queries.push(query);
        }
        if (queries.length > 0) {
            store.proxy.extraParams = {
                filter: Ext.JSON.encode(queries)
            }
        } else {
            store.proxy.extraParams = null;
        }

        store.loadPage(1);
    },
    clearParams: function () {

        var items = this.ownerCt.items.items;
        var store = this.ownerCt.ownerCt.getStore();

        for (var i = 0; i < items.length; i++) {
            if (items[i].xtype == 'button')
                continue;
            if (Ext.isEmpty(items[i].value))
                continue;
            items[i].setValue('');
        }

        store.proxy.extraParams = null;
    },
    /**
     * 保存配置
     * @param tab
     */
    saveGenerateProcessConfig: function (tab) {
        var mask = new Ext.LoadMask(tab, {
            msg: "加载中..."
        });
        var createOrEdit = tab.createOrEdit;
        var url = mBomApiPath + 'api/optionalProcesses';
        var method = 'POST';
        if (createOrEdit == 'edit') {
            method = 'PUT';
            url = mBomApiPath + 'api/optionalProcesses/' + tab.recordId;
        }
        var jsonData = tab.getValue();//校验通过，成功获取到数据
        if (jsonData) {
            mask.show();
            Ext.Ajax.request({
                url: url,
                method: method,
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                jsonData: jsonData,
                success: function (response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    if (responseMessage.success) {
                        mask.hide();
                        tab.createOrEdit = createOrEdit = 'edit';
                        tab.recordId = responseMessage.data._id;
                        var baseInfoForm = tab.getComponent('baseInfoForm');
                        var generateProcessConfigPage = top.Ext.getCmp('tabs').getComponent('edit_generateProcess');
                        generateProcessConfigPage.setTitle(i18n.getKey(createOrEdit) + i18n.getKey('generate') + i18n.getKey('process') + i18n.getKey('config'));
                        baseInfoForm.setTitle(i18n.getKey(createOrEdit) + i18n.getKey('baseInfo'));
                        baseInfoForm.inputMapping.setTitle(i18n.getKey(createOrEdit) + i18n.getKey('inputMapping'));
                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('savesuccess'));
                        var multilanguage_button = tab.child("toolbar").getComponent("multilanguage_button");
                        multilanguage_button.objectClazz = responseMessage.data.clazz;
                        multilanguage_button.objectId = responseMessage.data._id;
                        multilanguage_button.checkIsNeedMultiLanguage(multilanguage_button.objectId, multilanguage_button.objectClazz, multilanguage_button.btnAlwaysShow);
                    } else {
                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                        mask.hide();
                    }
                },
                failure: function (response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                    mask.hide();
                }
            })
        }
    },

    showExpression: function (value) {
        var me = this;
        var items = [];
        var conditions = JSON.parse(JSON.stringify(value));
        var countItems = [];
        var count = 0;
        for (var i in conditions) {
            var item = null;
            if (i == 'clazz') {
                conditions[i] = conditions[i].substring(conditions[i].lastIndexOf('.') + 1, (conditions[i].length));
            }
            if (i == 'inputs') {
                if (!Ext.isEmpty(conditions[i])) {
                    var inputFieldSet = [];
                    for (var k = 0; k < conditions[i].length; k++) {
                        var config = conditions[i][k];
                        var nextItem = [];
                        for (var j in config) {
                            if (j == 'clazz') {
                                config[j] = config[j].substring(config[j].lastIndexOf('.') + 1, (config[j].length));
                            }
                            if (j == 'multilingualKey') {//跳过
                                continue;
                            }
                            var configItem = {
                                xtype: 'displayfield',
                                fieldLabel: i18n.getKey(j),
                                value: config[j]
                            };
                            if (j == 'value') {
                                var items2 = [];
                                for (var h in config[j]) {
                                    if (h == 'clazz') {
                                        config[j][h] = config[j][h].substring(config[j][h].lastIndexOf('.') + 1, (config[j][h].length));
                                    }
                                    if (h == 'multilingualKey' || h == 'constraints') {//跳过
                                        continue;
                                    }
                                    if (h == 'expression') {
                                        var id = JSGetUUID();
                                        var value = config[j][h];
                                        var item2 = {
                                            xtype: 'displayfield',
                                            fieldLabel: i18n.getKey(h),
                                            value: '<a href="#" id=' + id + '>' + '查看表达式' + '</a>',
                                            listeners: {
                                                render: function (display) {
                                                    var clickElement = document.getElementById(id);
                                                    if (!Ext.isEmpty(clickElement)) {
                                                        clickElement.addEventListener('click', function () {
                                                            me.showExpression(value)
                                                        }, false);
                                                    }
                                                }
                                            }
                                        };
                                    } else {
                                        var item2 = {
                                            xtype: 'displayfield',
                                            fieldLabel: i18n.getKey(h),
                                            value: config[j][h]
                                        };
                                    }

                                    items2.push(item2)
                                }
                                configItem = {
                                    xtype: 'fieldcontainer',
                                    padding: false,
                                    labelAlign: 'top',
                                    border: false,
                                    title: i18n.getKey(j),
                                    fieldLabel: i18n.getKey(j),
                                    defaults: {
                                        margin: '0 0 10 30'
                                    },
                                    items: items2
                                };
                            }
                            nextItem.push(configItem);
                        }

                        inputFieldSet.push({
                            xtype: 'fieldset',
                            labelAlign: 'top',
                            collapsed: true,
                            title: i18n.getKey('input') + (k + 1),
                            fieldLabel: i18n.getKey('input') + (k + 1),
                            collapsible: true,
                            items: nextItem,
                            defaults: {
                                margin: '0 0 10 30'
                            }
                        });

                    }
                    var inputContainer = {
                        xtype: 'fieldcontainer',
                        items: inputFieldSet,
                        fieldLabel: i18n.getKey('input'),
                        labelAlign: 'top'
                    }
                    items.push(inputContainer);
                }
            } else {
                if (i == 'multilingualKey') {//不显示的字段

                } else {
                    item = {
                        xtype: 'displayfield',
                        fieldLabel: i18n.getKey(i),
                        value: conditions[i]
                    }
                    items.push(item)
                }
            }
        }
        var form = Ext.create('Ext.form.Panel', {
            bodyPadding: 10,
            autoScroll: true,
            border: false,
            items: items
        });
        Ext.create('Ext.window.Window', {
            title: i18n.getKey('check') + i18n.getKey('expression'),
            height: 350,
            width: 450,
            autoScroll: true,
            maximizable: true,
            modal: true,
            constrain: true,
            layout: 'fit',
            items: form
        }).show();
    },


    checkInputMaterial: function (value) {
        var me = this;
        var inputUnitStore = Ext.create('Ext.data.Store', {
            fields: [
                {
                    name: 'material',
                    type: 'object'
                }, {
                    name: 'qty',
                    type: 'object'
                }, {
                    name: 'condition',
                    type: 'object'
                }
            ],
            data: value,
            pageSize: 25,
            autoLoad: false,
            autoSync: true,
            proxy: {
                type: 'pagingmemory',
                reader: {
                    type: 'json'
                }
            }
        });
        var win = Ext.create('Ext.window.Window', {
            layout: 'fit',
            title: i18n.getKey('check') + i18n.getKey('inputMaterial'),
            items: [
                {
                    xtype: 'grid',
                    store: inputUnitStore,
                    height: 350,
                    width: 700,
                    selType: 'checkboxmodel',
                    viewConfig: {
                        stripeRows: true,
                        enableTextSelection: true
                    },
                    multiSelect: true,
                    columns: [
                        {
                            xtype: 'rownumberer',
                            tdCls: 'vertical-middle'
                        },
                        {
                            dataIndex: 'material',
                            tdCls: 'vertical-middle',
                            xtype: 'componentcolumn',
                            text: i18n.getKey('material'),
                            flex: 1,
                            renderer: function (value, metadata) {
                                var id = JSGetUUID();
                                var expression = null;
                                var returnstr = '';
                                for (var i in value) {
                                    if (i == 'clazz') {
                                        //returnstr += i + ' :  ' + value[i].substring(value[i].lastIndexOf('.') + 1, value[i].length) + '<br>';
                                    } else if (i == 'expression') {
                                        returnstr += i + ' : <a href="#" id=' + id + '>' + '查看表达式' + '</a>';
                                        expression = value[i];
                                    } else if (i == 'multilingualKey' || i == 'constraints') {

                                    } else {
                                        returnstr += i + ' :  ' + value[i] + '<br>';
                                    }
                                }
                                return {
                                    xtype: 'displayfield',
                                    value: '<div style="white-space:normal;">' + returnstr + '</div>',
                                    listeners: {
                                        render: function (display) {
                                            var clickElement = document.getElementById(id);
                                            if (!Ext.isEmpty(clickElement)) {
                                                clickElement.addEventListener('click', function () {
                                                    me.showExpression(expression);
                                                }, false);
                                            }
                                        }
                                    }
                                };
                            }

                        },
                        {
                            dataIndex: 'qty',
                            text: i18n.getKey('qty'),
                            tdCls: 'vertical-middle',
                            flex: 1,
                            xtype: 'componentcolumn',
                            renderer: function (value, metadata) {
                                var id = JSGetUUID();
                                var expression = null;
                                var returnstr = '';
                                for (var i in value) {
                                    if (i == 'clazz') {
                                        // returnstr += i + ' :  ' + value[i].substring(value[i].lastIndexOf('.') + 1, value[i].length) + '<br>';
                                    } else if (i == 'expression') {
                                        returnstr += i + ' : <a href="#" id=' + id + '>' + '查看表达式' + '</a>';
                                        expression = value[i];
                                    } else if (i == 'multilingualKey' || i == 'constraints') {

                                    } else {
                                        returnstr += i + ' :  ' + value[i] + '<br>';
                                    }
                                }
                                return {
                                    xtype: 'displayfield',
                                    value: '<div style="white-space:normal;">' + returnstr + '</div>',
                                    listeners: {
                                        render: function (display) {
                                            var clickElement = document.getElementById(id);
                                            if (!Ext.isEmpty(clickElement)) {
                                                clickElement.addEventListener('click', function () {
                                                    me.showExpression(expression);
                                                }, false);
                                            }
                                        }
                                    }
                                };
                            }
                        },
                        {
                            dataIndex: 'condition',
                            tdCls: 'vertical-middle',
                            text: i18n.getKey('condition'),
                            xtype: 'componentcolumn',
                            flex: 1,
                            renderer: function (value, metadata) {
                                var id = JSGetUUID();
                                var expression = null;
                                var returnstr = '';
                                for (var i in value) {
                                    if (i == 'clazz') {
                                        // returnstr += i + ' :  ' + value[i].substring(value[i].lastIndexOf('.') + 1, value[i].length) + '<br>';
                                    } else if (i == 'expression') {
                                        returnstr += i + ' : <a href="#" id=' + id + '>' + '查看表达式' + '</a>';
                                        expression = value[i];
                                    } else if (i == 'multilingualKey' || i == 'constraints') {

                                    } else {
                                        returnstr += i + ' :  ' + value[i] + '<br>';
                                    }
                                }
                                return {
                                    xtype: 'displayfield',
                                    value: '<div style="white-space:normal;">' + returnstr + '</div>',
                                    listeners: {
                                        render: function (display) {
                                            var clickElement = document.getElementById(id);
                                            if (!Ext.isEmpty(clickElement)) {
                                                clickElement.addEventListener('click', function () {
                                                    me.showExpression(expression);
                                                }, false);
                                            }
                                        }
                                    }
                                };
                            }

                        }
                    ],
                    bbar: Ext.create('Ext.PagingToolbar', {
                        store: inputUnitStore,
                        displayInfo: true,
                        displayMsg: '',
                        emptyMsg: i18n.getKey('noData')
                    })
                }
            ]
        })
        win.show();
    },
    editCritical: function (store, record, editOrNew) {
        if (Ext.isEmpty(record)) {
            record = Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.model.CriticalModel', {
                type: "",
                required: {}
            });
        }
        Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.view.EditCritical', {
            store: store,
            record: record,
            editOrNew: editOrNew
        }).show();
    }
})
