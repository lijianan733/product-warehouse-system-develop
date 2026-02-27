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
Ext.define('CGP.compose.jobconfig.view.impressiondistributeconfig.view.MultiLanguageField', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.multi_language_field',
    layout: 'fit',
    rawData: null,
    labelAlign: 'left',
    defaults: {},
    tipInfo: '配置多种语言的文本信息',
    diySetValue: function (data) {
        var me = this;
        me.rawData = data;
    },
    diyGetValue: function () {
        if (me.rendered == true) {

        } else {
            return me.rawData;
        }
    },
    initComponent: function () {
        var me = this;
        me.items = [{
            xtype: 'button',
            flex: 1,
            text: '配置',
            handler: function () {
                var win = Ext.create('Ext.window.Window', {
                    modal: true,
                    constrain: true,
                    layout: 'fit',
                    width: 900,
                    title: '文本信息',
                    height: 550,
                    items: [{
                        xtype: 'gridwithcrud2',
                        resourceName: '多语言文本',
                        store: Ext.create('Ext.data.Store', {
                            groupField: 'i18n',
                            fields: [
                                'textDescription', 'fontFamily', 'fontSize', 'color', 'i18n'
                            ],
                            data: [],
                            proxy: {
                                type: 'memory'
                            }
                        }),
                        gridCfg: {
                            title: '语言',
                            features: [{ftype:'grouping'}],
                            columns: [
                                {
                                    dataIndex: 'i18n',
                                    text: '语言'
                                }
                            ]
                        },
                        formCfg: {
                            title: '文本配置',
                            items: [
                                {
                                    xtype: 'textarea',
                                    name: 'textDescription',
                                    fieldLabel: '文本',
                                    itemId: 'textDescription'
                                }, {
                                    xtype: 'color_selector',
                                    name: 'color',
                                    fieldLabel: '颜色(十进制值)',
                                    itemId: 'color'
                                }, {
                                    xtype: 'numberfield',
                                    minValue: 1,
                                    allowDecimals: false,
                                    name: 'fontSize',
                                    itemId: 'fontSize',
                                    fieldLabel: '字体大小',
                                }, {
                                    xtype: 'font_grid_combo',
                                    name: 'fontFamily',
                                    itemId: 'fontFamily',
                                    fieldLabel: '字体',
                                }, {
                                    xtype: 'language_code_gridcombo',
                                    name: 'i18n',
                                    itemId: 'i18n',
                                    fieldLabel: '语言',
                                }
                            ]
                        }
                    }],
                    bbar: {
                        xtype: 'bottomtoolbar',
                        saveBtnCfg: {
                            handler: function (btn) {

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