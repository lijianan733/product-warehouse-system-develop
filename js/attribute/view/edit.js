Ext.Loader.syncRequire([
    'Ext.ux.form.GridField',
    'CGP.attribute.view.OptionGrid'
]);
Ext.onReady(function () {
    var notOptional = ['TextField', 'TextArea', 'Date', 'File', 'Canvas', 'YesOrNo', 'DiyConfig', 'DiyDesign'];
    var optionGrid = null;
    var page = Ext.widget({
        block: 'attribute',
        xtype: 'uxeditpage',
        tbarCfg: {
            btnCopy: {
                handler: function () {
                    var form = this.ownerCt.ownerCt;
                    var basicForm = this.ownerCt.ownerCt.form;
                    var me = basicForm;
                    me.changeMode(me.mode.creating);
                    me._rawModels.each(function (m) {
                        var rec = m.copy();
                        rec.setId(null);
                        var options = rec.get('options');
                        for (var i = 0; i < options.length; i++) {
                            options[i].id = null;
                        }
                        Ext.data.Model.id(rec);//自动生成id
                        me.loadModel(rec);
                        basicForm.setValuesByModel(rec);
                        for (var i = 0; i < options.length; i++) {
                            var gridFiled = form.getComponent('options');
                            gridFiled._grid.store.getAt(i).set('id', -i - 1);
                            gridFiled._grid.store.getAt(i).modified = {'id': -i - 1};
                        }
                    });
                    top.Ext.getCmp("tabs").getComponent('attribute_edit').setTitle('新建_属性');
                }
            }
        },
        gridPage: 'attribute.html',
        formCfg: {
            layout: {
                type: 'vbox',
            },
            defaults: {
                margin: '5 25',
            },
            model: 'CGP.attribute.model.Attribute',
            items: [
                {
                    name: 'name',
                    allowBlank: false,
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('name'),
                    itemId: 'name'
                },
                {
                    name: 'validationExp',
                    xtype: 'textfield',
                    hidden: true,
                    fieldLabel: i18n.getKey('validationExp'),
                    itemId: 'validationExp'
                },
                {
                    name: 'code',
                    allowBlank: false,
                    xtype: 'textfield',
                    vtype: 'code',
                    /*     regex: /^\S+.*\S+$/,
                         regexText: '值的首尾不能存在空格！',*/
                    fieldLabel: i18n.getKey('code'),
                    itemId: 'code'
                },
                {
                    name: 'required',
                    xtype: 'checkbox',
                    hidden: true,
                    fieldLabel: i18n.getKey('required'),
                    itemId: 'required'
                },
                {
                    name: 'valueType',
                    allowBlank: false,
                    xtype: 'combo',
                    editable: false,
                    itemId: 'valueType',
                    fieldLabel: i18n.getKey('valueType'),
                    queryMode: 'local',
                    valueField: 'value',
                    displayField: 'name',
                    store: Ext.create('Ext.data.Store', {
                        fields: ['name', 'value'],
                        data: [
                            {name: 'Boolean', value: 'Boolean'},
                            {name: 'String', value: 'String'},
                            {name: 'Array', value: 'Array'},
                            {name: 'Date', value: 'Date'},
                            {name: 'Number', value: 'Number'},
                            {name: 'YearMonth', value: 'YearMonth'},
                            {name: 'Color', value: 'Color'}
                        ]
                    }),
                    changeCount: 0,
                    listeners: {
                        "change": function (combo, newValue, oldValue) {
                            var options = combo.ownerCt.getComponent('options');
                            options?.valueType ? options.valueType = newValue : null;
                        }
                    }
                },
                {
                    name: 'showInFrontend',
                    xtype: 'checkbox',
                    hidden: true,
                    fieldLabel: i18n.getKey('showInFrontend'),
                    itemId: 'showInFrontend'
                },
                {
                    name: 'selectType',
                    allowBlank: false,
                    xtype: 'combo',
                    editable: false,
                    itemId: 'selectType',
                    valueField: 'value',
                    displayField: 'name',
                    fieldLabel: i18n.getKey('selectType'),
                    queryMode: 'local',
                    store: Ext.create('Ext.data.Store', {
                        fields: ['name', 'value'],
                        data: [
                            {name: '输入型', value: 'NON'},
                            {name: '单选型', value: 'SINGLE'},
                            {name: '多选型', value: 'MULTI'}
                        ]
                    }),
                    listeners: {
                        change: function (view, newValue, oldValue) {
                            var inputType = view.ownerCt.getComponent('inputType');
                            var inputTypeValue = {
                                'NON': 'TextField',
                                'SINGLE': 'DropList',
                                'MULTI': 'CheckBox'
                            };
                            inputType.setValue(inputTypeValue[newValue]);
                        }
                    }
                },
                {
                    editable: false,
                    allowBlank: false,
                    name: 'inputType',
                    hidden: true,
                    xtype: 'combo',
                    store: new Ext.data.ArrayStore({
                        fields: [
                            'name'
                        ],
                        data: [
                            ['TextField'],
                            ['TextArea'],
                            ['Date'],
                            ['File'],
                            ['Canvas'],
                            ['DropList'],
                            ['CheckBox'],
                            ['RadioButtons'],
                            ['YesOrNo'],
                            ['Color'],
                            ['DiyConfig'],
                            ['DiyDesign']
                        ]
                    }),
                    fieldLabel: i18n.getKey('inputType'),
                    displayField: 'name',
                    valueField: 'name',
                    itemId: 'inputType',
                    emptyText: '---' + i18n.getKey('selectInputType ') + '---',
                    listeners: {
                        "change": function (combo, newValue, oldValue) {
                            var p = combo.ownerCt.ownerCt;
                            var options = combo.ownerCt.getComponent('options');
                            if (Ext.Array.contains(notOptional, combo.getValue()) || Ext.isEmpty(newValue)) {
                                if (!Ext.isEmpty(options) && options.isVisible()) {
                                    options.setDisabled(true);
                                    options.setVisible(false);
                                    options.getGrid().setVisible(false);
                                }
                            } else {
                                options.setDisabled(false);
                                options.setVisible(true);
                                options.getGrid().setVisible(true);
                            }
                        }
                    }
                },
                {
                    name: 'useInCategoryNavigation',
                    xtype: 'checkbox',
                    hidden: true,
                    fieldLabel: i18n.getKey('useInCategoryNavigation'),
                    itemId: 'useInCategoryNavigation'
                },
                {
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('提示按钮名称'),
                    itemId: 'guideName',
                    name: 'guideName',
                    allowBlank: true,
                },
                {
                    xtype: 'fileuploadv2',
                    fieldLabel: i18n.getKey('提示信息跳转地址'),
                    itemId: 'guideUrl',
                    name: 'guideUrl',
                    UpFieldLabel: i18n.getKey('image'),
                    allowBlank: true,
                    isShowImage: true,        //是否显示预览图
                    imageSize: 50,            //预览图大小 width and height 也控制输入框大小
                    valueUrlType: 'part',   //完整路径 full, 部分路径 part, 文件信息 object
                    isFormField: true,
                },
                {
                    xtype: 'textarea',
                    fieldLabel: i18n.getKey('属性简述'),
                    allowBlank: true,
                    itemId: 'shortDesc',
                    name: 'shortDesc',
                    height: 50,
                },
                {
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('属性名称别名'),
                    allowBlank: true,
                    itemId: 'nickName',
                    name: 'nickName',
                    tipInfo: '在产品页中,将默认使用属性名称,若配置别名将优先使用别名!',
                },
                {
                    xtype: 'option_grid',
                    name: 'CGP.attribute.model.Attribute.options',
                    itemId: 'options',
                    colspan: 2,
                    hidden: true,
                    disabled: true,
                    width: 1200,
                    allowBlank: false,
                    fieldLabel: i18n.getKey('options'),
                }
            ]
        },
        listeners: {
            afterrender: function (page) {
                if (!Ext.isEmpty(JSGetQueryString('copyId'))) {
                    var url = adminPath + 'api/attributes/' + JSGetQueryString('copyId')

                    JSAjaxRequest(url, "GET", true, null, null, function (require, success, response) {
                        if (success) {
                            var responseText = Ext.JSON.decode(response.responseText);
                            if (responseText.success) {
                                var selectedAtr = responseText.data;
                                selectedAtr['id'] = null;
                                var options = selectedAtr['options'];
                                options.forEach(function (item, i) {
                                    item['id'] = -1 - i;
                                });

                                var model = page.form.form.getModel()[0];
                                for (var i in selectedAtr) {
                                    model.set(i, selectedAtr[i]);
                                }
                                setTimeout(function () {
                                    page.form.form.setValuesByModel(model);
                                }, 500)
                            }
                        }
                    });
                }
            }
        }
    });
});