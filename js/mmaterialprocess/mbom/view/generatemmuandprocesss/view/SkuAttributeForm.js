/**
 * Created by nan on 2019/5/25.
 */
Ext.Loader.syncRequire(['CGP.mmaterialprocess.mbom.view.generatemmuandprocesss.model.SkuAttributeModel'])
Ext.define('CGP.mmaterialprocess.mbom.view.generatemmuandprocesss.view.SkuAttributeForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    columnCount: 1,
    configurableId: null,
    itemId: 'skuAttributeForm',
    configurableProductId: null,
    listeners: {
        'afterrender': function (thisForm) {
            thisForm.setValue(thisForm.attributeStore);
        }
    },
    isValid: function () {
        this.msgPanel.hide();
        var errors = {};
        var isValid = true;
        this.items.items.forEach(function (f) {
            if (!f.isValid()) {
                isValid = false;
                if (Ext.isObject(f.getErrors())) {
                    Ext.Object.merge(errors, f.getErrors());
                } else {
                    errors[f.getFieldLabel()] = f.getErrors();
                }
            }
        });
        isValid ? null : this.showErrors(errors);
        return isValid;
    },
    constructor: function (config) {
        var me = this;
        config = config || {};
        Ext.apply(me, config);
        config = Ext.apply({
            title: i18n.getKey('attributeValue')
        }, config);
        me.callParent([config]);
        me.content = me;
    },
    getValue: function () {
        var me = this;
        var values = [];
        me.items.each(function (item) {
            var value = {};
            var v = item.getValue();
            if (item.xtype == 'datefield') {
                value.value = item.getSubmitValue();
            } else {
                if (Ext.isObject(v)) {
                    if (v[item.name] == 'YES' || v[item.name] == 'NO')
                        value.value = v[item.name];
                    else {

                        if (Ext.isArray(v[item.name])) {
                            value.value = v[item.name].join(',');
                        } else {
                            value.value = v[item.name];
                        }
                    }
                } else if (item.xtype == 'combobox') {
                    value.value = v;
                } else {
                    value.value = v;
                }
            }
            value.id = item.name;
            values.push(value);
        })
        return values;
    },
    setValue: function (data) {
        var me = this;
        var attributes = me.attributes;
        if (data.isLoading()) {
            data.on('load', function (store, records) {
                records = me.moveItemToLast(records, function (item) {
                    return item.get('inputType') == 'DiyConfig' || item.get('inputType') == 'TextArea';
                })
                Ext.Array.each(records, function (attribute) {
                    me.addItem(attribute);
                })
            })
        } else {
            data.data.items.forEach(function (records) {
                records = me.moveItemToLast(records, function (item) {
                    return item.get('inputType') == 'DiyConfig' || item.get('inputType') == 'TextArea';
                })
                Ext.Array.each(records, function (attribute) {
                    me.addItem(attribute);
                })
            })


        }
    },
    addItem: function (attribute) {
        var me = this;
        var column = Qpp.CGP.util.createColumnByAttribute(attribute, {
            msgTarget: 'side',
            padding: '10 10 5 10',
            validateOnChange: false,
            plugins: [{
                ptype: 'uxvalidation'
            }]
        });
        me.add(column);
        return column;
    },
    moveItemToLast: function (parray, fn) {
        var i, j, tmp, array = Ext.clone(parray);
        //index;
        var needMove = [];
        for (i = 0; i < array.length; i++) {
            if (fn.call(array, array[i])) {
                needMove.push(i);
            }
        }
        for (j = 0; j < needMove.length; j++) {
            var change1 = array[(array.length - 1 - j)];
            var change2 = array[needMove[j]];
            tmp = change1;
            array[(array.length - 1 - j)] = change2;
            array[needMove[j]] = tmp;
        }
        return array;
    },
    initComponent: function () {
        var me = this;
        Ext.Ajax.request({
            url: adminPath + 'api/products/configurable/' + me.configurableProductId + '/skuAttributes',
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    var skuAttributeArray = [];
                    for (var i = 0; i < responseMessage.data.length; i++) {
                        var item = responseMessage.data[i];
                        /*  if (item.isSku == true) {
                              skuAttributeArray.push(responseMessage.data[i].attribute);
                          }*/
                        skuAttributeArray.push(responseMessage.data[i].attribute);

                    }
                    me.attributeStore = new Ext.data.Store({
                        model: 'CGP.mmaterialprocess.mbom.view.generatemmuandprocesss.model.SkuAttributeModel',
                        remoteSort: false,
                        data: skuAttributeArray
                    });

                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        me.callParent();
    }
})
