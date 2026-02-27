/**
 * @author nan 多语言配置组件
 * @date 2025/6/24
 * @description TODO
 */
Ext.Loader.syncRequire([
    'Ext.ux.grid.GridWithCRUD2',
    'CGP.pagecontentschemav3.view.ColorSelector',
    'CGP.font.view.FontGridCombo',
    'CGP.language.view.LanguageCodeGridCombo'

])
Ext.define('CGP.compose.jobconfig.view.impressiondistributeconfig.view.MultiLanguageFieldV2', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.multi_language_field_v2',
    layout: 'fit',
    rawData: null,
    labelAlign: 'left',
    defaults: {},
    tipInfo: '配置多种语言的文本信息',
    templateFile: '',//模板文件的路径，格式如下：/description_page/henry_test_i18n_001.svg,需附带上一级目录路径
    /**
     *  [{
     *      i18n:'',
     *      textInfos:[]
     *
     *  }]
     * @param data
     */
    diySetValue: function (data) {
        var me = this;
        var result = [];
        if (data && Ext.isArray(data)) {
            data?.map(function (item) {
                var i18n = item.i18n;
                var textInfos = item.textInfos;
                textInfos.map(function (textInfo) {
                    textInfo.i18n = i18n;
                    result.push(textInfo);
                });
            });
            me.rawData = result;
        }
    },
    diyGetValue: function () {
        var me = this;
        var result = {};
        me.rawData?.map(function (item) {
            var i18n = item.i18n;
            result[i18n] = result[i18n] || [];
            result[i18n].push(item);
        });
        var arr = [];
        for (var i in result) {
            arr.push({
                i18n: i,
                textInfos: result[i]
            });
        }
        return arr;
    },
    loadElementInfo: function (elementIdStore) {
        var me = this;
        var url = composingPath + `api/templates/file/textBlockTagIds?fileName=${me.templateFile}`;
        JSAjaxRequest(url, "GET", true, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    var data = responseText.data;
                    var arr = [];
                    data.map(function (item) {
                        arr.push({
                            id: item
                        });
                    });
                    elementIdStore.proxy.data = arr;
                    elementIdStore.load();
                }
            }
        });
    },
    initComponent: function () {
        var me = this;
        var elementIdStore = Ext.create('Ext.data.Store', {
            fields: ['id'],
            data: [],
            proxy: {
                type: 'memory'
            }
        });
        me.items = [{
            xtype: 'button',
            flex: 1,
            text: '配置',
            handler: function () {
                me.loadElementInfo(elementIdStore);
                var win = Ext.create('Ext.window.Window', {
                    modal: true,
                    constrain: true,
                    layout: 'fit',
                    width: 950,
                    title: '文本信息',
                    height: 550,
                    multi_language_field_v2: me,
                    items: [{
                        xtype: 'gridwithcrud',
                        autoScroll: true,
                        itemId: 'grid',
                        //identityField: 'i18n',
                        resourceName: '文本信息',
                        store: Ext.create('Ext.data.Store', {
                            fields: [
                                'textDescription', 'fontFamily', 'fontSize', 'colorExpression', 'i18n', 'tagIds', 'backgroundExpression'
                            ],
                            groupField: 'i18n',
                            data: me.rawData || [],
                            proxy: {
                                type: 'memory'
                            }
                        }),
                        features: [{ftype: 'grouping'}],
                        columns: [
                            {
                                dataIndex: 'i18n',
                                text: '语言',
                                width: 70,
                            },
                            {
                                xtype: 'auto_bread_word_column',
                                dataIndex: 'textDescription',
                                text: '文本',
                                flex: 1
                            }, {
                                xtype: 'auto_bread_word_column',
                                dataIndex: 'fontFamily',
                                text: '字体',
                                width: 70,
                            }, {
                                dataIndex: 'fontSize',
                                text: '字体大小',
                                width: 75,
                            }, {
                                xtype: 'componentcolumn',
                                dataIndex: 'colorExpression',
                                text: '字体颜色(十进制值)',
                                width: 150,
                                renderer: function (value, metaData, record) {
                                    if (value.clazz == 'com.qpp.cgp.value.ConstantValue') {
                                        var color = (`<a class=colorpick style="background-color:#${Number(value.value).toString(16)}"></a>` + value.value);
                                        return color;
                                    } else if (value.clazz == 'com.qpp.cgp.value.ExpressionValueEx') {
                                        return {
                                            xtype: 'atag_displayfield',
                                            value: '查看',
                                            clickHandler: function () {
                                                JSShowExpression(value?.expression?.expression, '表达式');
                                            }
                                        }
                                    }
                                }
                            },
                            {
                                dataIndex: 'backgroundExpression',
                                text: '背景颜色(十进制值)',
                                width: 150,
                                renderer: function (value, metaData, record) {
                                    if (value?.clazz == 'com.qpp.cgp.value.ConstantValue') {
                                        var color = (`<a class=colorpick style="background-color:#${Number(value.value).toString(16)}"></a>` + value.value);
                                        return color;
                                    } else if (value?.clazz == 'com.qpp.cgp.value.ExpressionValueEx') {
                                        return {
                                            xtype: 'atag_displayfield',
                                            value: '查看',
                                            clickHandler: function () {
                                                JSShowExpression(value?.expression?.expression, '表达式');
                                            }
                                        }
                                    }
                                }
                            },
                            {
                                xtype: 'auto_bread_word_column',
                                dataIndex: 'tagIds',
                                text: '文本信息填充元素Id',
                                minWidth: 150,
                                flex: 1,
                                renderer: function (value) {
                                    return value.toString();
                                }
                            }
                        ],
                        winConfig: {
                            formConfig: {
                                layout: 'vbox',
                                isValidForItems: true,
                                width: 500,
                                defaults: {
                                    width: '100%',
                                    margin: '5 25',
                                    allowBlank: false,
                                },
                                items: [
                                    {
                                        xtype: 'language_code_gridcombo',
                                        name: 'i18n',
                                        itemId: 'i18n',
                                        fieldLabel: '语言',
                                        listeners: {
                                            afterrender: function () {
                                                var me = this;
                                                var record = me.ownerCt.ownerCt.record;
                                                if (record) {
                                                    me.setReadOnly(true);
                                                    me.setFieldStyle('background-color: silver');
                                                }
                                            }
                                        }
                                    },
                                    {
                                        xtype: 'textarea',
                                        name: 'textDescription',
                                        fieldLabel: '文本',
                                        grow: true,
                                        growMax: 450,
                                        itemId: 'textDescription'
                                    }, {
                                        xtype: 'numberfield',
                                        minValue: 1,
                                        maxValue: 100,
                                        allowDecimals: false,
                                        name: 'fontSize',
                                        itemId: 'fontSize',
                                        fieldLabel: '字体大小',
                                    }, {
                                        xtype: 'font_grid_combo',
                                        name: 'fontFamily',
                                        itemId: 'fontFamily',
                                        fieldLabel: '字体',
                                    },
                                    {
                                        xtype: 'valueexfield',
                                        fieldLabel: '字体颜色(十进制值)',
                                        value: 0,
                                        name: 'colorExpression',
                                        itemId: 'colorExpression',
                                        diyValueExInputConfig: {
                                            xtype: 'color_selector',
                                            fieldLabel: null,
                                            value: 0,
                                            diySetValue: function (data) {
                                                var me = this;
                                                me.setValue({
                                                    displayCode2: data
                                                });
                                            },
                                            diyGetValue: function () {
                                                var me = this;
                                                return me.getRawValue() || null;
                                            },
                                        }
                                    },
                                    {
                                        xtype: 'valueexfield',
                                        name: 'backgroundExpression',
                                        itemId: 'backgroundExpression',
                                        fieldLabel: '背景颜色(十进制值)',
                                        value: 0,
                                        allowBlank: true,
                                        diyValueExInputConfig: {
                                            xtype: 'color_selector',
                                            fieldLabel: null,
                                            value: 0,
                                            diySetValue: function (data) {
                                                var me = this;
                                                me.setValue({
                                                    displayCode2: data
                                                });
                                            },
                                            diyGetValue: function () {
                                                var me = this;
                                                return me.getRawValue() || null;
                                            },
                                        }
                                    },
                                    {
                                        xtype: 'arraydatafield',
                                        name: 'tagIds',
                                        itemId: 'tagIds',
                                        resultType: 'Array',//该组件获取结果和设置值的数据类型
                                        fieldLabel: '文本信息填充元素Id',
                                        diyInputComponent: {
                                            xtype: 'multicombobox',
                                            editable: false,
                                            margin: '5 25',
                                            width: 450,
                                            fieldLabel: i18n.getKey('填充元素Id'),
                                            displayField: 'id',
                                            valueField: 'id',
                                            titleField: 'id',
                                            queryMode: 'local',
                                            allowBlank: false,
                                            store: elementIdStore
                                        }
                                    }
                                ]
                            }
                        }
                    }],
                    bbar: {
                        xtype: 'bottomtoolbar',
                        saveBtnCfg: {
                            handler: function (btn) {
                                var win = btn.ownerCt.ownerCt;
                                var grid = win.getComponent('grid');
                                var data = grid.store.proxy.data;
                                win.multi_language_field_v2.rawData = data;
                                win.close();
                            }
                        }
                    }
                });
                win.show();
            }
        }];
        me.callParent();
    }
})