/**
 * @author xiu
 * @date 2023/7/11
 */
Ext.Loader.syncRequire([
    'CGP.pagecontentschemav3.view.TagsField',
    'CGP.pagecontentschemav3.view.DiyTagsField',
    'CGP.pagecontentschemav3.view.EffectTypeField'
])
Ext.define('CGP.pcfilterstrategy.controller.Controller', {
    editQuery: function (url, jsonData, isEdit) {
        var data = [],
            method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequest(url, method, true, jsonData, successMsg, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText.data.content || responseText.data;
                }
            }
        }, true);
    },

    asyncEditQuery: function (url, jsonData, isEdit, callFn) {
        var method = isEdit ? 'PUT' : 'POST';

        JSAjaxRequest(url, method, true, jsonData, false, callFn, true);
    },

    getQuery: function (url) {
        var data = [];

        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText.data.content || responseText.data;
                }
            }
        })
        return data;
    },

    deleteQuery: function (url) {
        JSAjaxRequest(url, 'DELETE', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    console.log(responseText.data.content || responseText.data);
                }
            }
        }, true)
    },

    getRawData: function (mvtId) {
        var me = this,
            url = adminPath + `api/pagecontentpreprocess/${mvtId}/pageContentSchema`,
            data = mvtId ? me.getQuery(url) : {};

        return data;
    },

    createFieldSet: function (container, title, data, isReadOnly) {
        var controller = this,
            type = JSGetQueryString('type'), //获取页面所在类型范围 1.全局GLOBAL 2.产品PRDUCT 3.PMVT 4.MMVT 5.SMVT
            isMVT = ['PMVT', 'MMVT', 'SMVT'].includes(type),
            mvtId = isMVT ? JSGetQueryString('relatedId') : '', //只有mvt才有数据
            itemGather = {
                LayerFilter: function(){
                    return {
                        clazz: 'com.qpp.cgp.domain.bom.runtime.view.LayerFilter',
                        titleText: 'Layer过滤',
                        items: [
                            {
                                xtype: 'effect_type_field',
                                allowBlank: true,
                                haveReset: true,
                                width: 340,
                                tipInfo: '',
                            },
                            {
                                xtype: 'tags_field',
                                name: 'tags',
                                itemId: 'tags',
                                allowDelete: !isReadOnly,
                                allowBlank: false,
                                allowChangSort: true,
                                isFormField: true,
                                multiSelect: true,
                                width: 420,
                                resultType: 'Array',
                            },
                        ]
                    }
                },
                DisplayObjectFilter: function(){
                    return {
                        clazz: 'com.qpp.cgp.domain.bom.runtime.view.DisplayObjectFilter',
                        titleText: 'DisplayObject过滤',
                        items: []
                    }
                },
                ElementAttributeFilter: function(){
                   var rawData = controller.getRawData(mvtId),
                       attributesStore = Ext.create('Ext.data.Store', {
                           fields: ['key', 'value'],
                           data: []
                       });
                    
                    return {
                        clazz: 'com.qpp.cgp.domain.bom.runtime.view.ElementAttributeFilter',
                        titleText: 'ElementAttribute过滤',
                        items: [
                            {
                                xtype: 'jsonpathselector',
                                fieldLabel: i18n.getKey('selector'),
                                name: 'selector',
                                itemId: 'selector',
                                width: 400,
                                allowBlank: true,
                                rawData: Ext.clone(rawData),
                                commonFun: function (selectPathKey, attributes) {
                                    attributesStore.proxy.data = [{
                                        key: selectPathKey,
                                        value: selectPathKey
                                    }]
                                    attributes.setValue(selectPathKey);
                                },
                                listeners: {
                                    change: function (field, newValue, oldValue, eOpts) {
                                        var selector = field.ownerCt,
                                            form = selector.ownerCt,
                                            selectPathKey = field.selectPathKey,
                                            attributes = form.getComponent('attributes'),
                                            selectPathValue = window.jsonpath.query(rawData, newValue)[0],
                                            // 判断value类型
                                            valueType = typeof selectPathValue,
                                            typeGather = {
                                                string: selector.commonFun,
                                                boolean: selector.commonFun,
                                                number: selector.commonFun,
                                                object: function () {
                                                    if (selectPathValue instanceof Array) {
                                                        attributesStore.proxy.data = [];

                                                        attributes.setValue('');
                                                    } else {
                                                        var keys = Object.keys(selectPathValue);

                                                        attributesStore.proxy.data = [];
                                                        keys.forEach(item => {
                                                            attributesStore.proxy.data.push({
                                                                key: item,
                                                                value: item
                                                            });
                                                        })
                                                        attributes.setValue('');
                                                    }
                                                },
                                            }
                                        typeGather[valueType](selectPathKey, attributes)
                                        attributesStore.load();
                                    }
                                }
                            },
                            {
                                xtype: 'diyTags_field',
                                width: 420,
                                allowDelete: !isReadOnly,
                                allowBlank: false,
                                allowChangSort: true,
                                isFormField: true,
                                multiSelect: true,
                                resultType: 'Array',
                                name: 'attributes',
                                itemId: 'attributes',
                                store: attributesStore,
                                valueField: 'key',
                                displayField: 'value',
                                fieldLabel: i18n.getKey('attributes'),
                            },
                        ]
                    }
                }
            },
            {titleText, items, clazz} = itemGather[title]();

        data.clazz = clazz;
        container.add({
            xtype: 'uxfieldset',
            collapsible: true,
            margin: '10 20 10 20',
            width: 500,
            padding: '10',
            defaultType: 'displayfield',
            title: JSCreateFont('green', true, i18n.getKey(titleText)),
            extraButtons: {
                delete: {
                    xtype: 'button',
                    iconCls: 'icon_cancel',
                    itemId: 'delete',
                    disable: isReadOnly,
                    hidden: isReadOnly,
                    margin: '0 0 0 5',
                    componentCls: "btnOnlyIcon",
                    tooltip: '删除此项',
                    ui: 'default-toolbar-small',
                    handler: function (btn) {
                        var uxfieldset = btn.ownerCt.ownerCt;
                        Ext.Msg.confirm(i18n.getKey('prompt'), '是否删除此项?', function (selector) {
                            if (selector === 'yes') {
                                container.remove(uxfieldset);
                            }
                        });
                    }
                },
                reset: {
                    xtype: 'button',
                    iconCls: 'icon_clear',
                    itemId: 'reset',
                    margin: '0 0 0 5',
                    disable: isReadOnly,
                    hidden: isReadOnly,
                    componentCls: "btnOnlyIcon",
                    tooltip: '清空内容',
                    ui: 'default-toolbar-small',
                    handler: function (btn) {
                        var uxfieldset = btn.ownerCt.ownerCt;
                        uxfieldset.reset();
                    }
                }
            },
            defaults: {
                width: '100%',
                margin: '5 10 5 5',
                flex: 1
            },
            items: Ext.Array.merge([
                {
                    xtype: 'textfield',
                    name: 'clazz',
                    itemId: 'clazz',
                    value: data.clazz,
                    hidden: true,
                    fieldLabel: i18n.getKey('clazz'),
                },
            ], items),
            diySetValue: function (data) {
                var me = this,
                    items = me.items.items;
                items.forEach(item => {
                    var itemData = data[item.name];
                    item.diySetValue ? item.diySetValue(itemData) : item.setValue(itemData)
                });
            },
            listeners: {
                afterrender: function (comp) {
                    console.log(data);
                    comp.diySetValue(data);
                    comp.setReadOnly(isReadOnly);
                }
            }
        })
    },

    openPage: function (me, name, type) {
        var relatedId = JSGetQueryString('relatedId') || '';
        JSOpen({
            id: me.block + me.editSuffix,
            url: path + "partials/" + me.block + "/" + me.editPage + '?name=' + name + '&type=' + type + '&relatedId=' + relatedId,
            title: me.pageText.create + '_' + 'PC视图操作',
            refresh: true
        });
    }
})