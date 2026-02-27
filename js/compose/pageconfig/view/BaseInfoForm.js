/**
 * Created by nan on 2020/6/22.
 * */
Ext.Loader.syncRequire([
    'CGP.compose.pageconfig.view.TemplateConfigFieldSet',
    'CGP.compose.pageconfig.view.PCConfigFieldSet',
    'CGP.compose.pageconfigrttype.store.RtTypeTreeStore',
    'CGP.compose.pageconfig.view.DescriptionPageConfig'
]);
Ext.define('CGP.compose.pageconfig.view.BaseInfoForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    itemId: 'baseInfoForm',
    header: false,
    autoScroll: true,
    record: null,
    width: '100%',
    isValidForItems: true,
    title: i18n.getKey('baseInfo'),
    defaults: {
        allowBlank: false,
        padding: '10 10 0 10',
        labelWidth: 150,
        width: '100%',
        msgTarget: 'side'
    },
    isValid: function () {
        this.msgPanel.hide();
        var isValid = true,
            errors = {};
        this.items.items.forEach(function (f) {
            if (f.getValue) {
                if (!f.isValid()) {
                    var errorInfo = f.getErrors();
                    if (Ext.isObject(errorInfo) && !Ext.Object.isEmpty(errorInfo)) {//处理uxfieldContainer的错误信息
                        errors = Ext.Object.merge(errors, errorInfo);
                    } else {
                        errors[f.getFieldLabel()] = errorInfo;
                    }
                    isValid = false;
                }
            }
        });
        isValid ? null : this.showErrors(errors);
        return isValid;
    },
    setValue: function (data) {
        var me = this;
        me.type = data.clazz;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.setValue && data[item.getName()]) {
                if (item.xtype == 'uxtreecombohaspaging') {
                    item.setInitialValue([data[item.getName()]._id]);
                } else {
                    item.setValue(data[item.getName()]);
                }
            }
        }
        if (Ext.isEmpty(data.pagePCGenerateConfig)) {
            var button = me.getComponent('pagePCGenerateConfigToolBar').getComponent('button');
            button.handler(button);
        }
        if (Ext.isEmpty(data.templateConfig)) {
            var button = me.getComponent('templateConfigToolBar').getComponent('button');
            button.handler(button);
        }
    },
    getValue: function () {
        var me = this;
        var result = {};
        me.items.items.forEach(function (item) {
            if (item.disabled == false && item.getValue) {
                result[item.getName()] = item.getValue();
            }
        });
        if (!Ext.isEmpty(result.context)) {
            result.context = {
                _id: result.context,
                clazz: 'com.qpp.cgp.domain.bom.attribute.RtType'
            }
        } else {
            delete result.context;
        }

        if (!result?.descriptionPageConfigs?.length) {
            delete result.descriptionPageConfigs
        }

        return result;
    },
    initComponent: function () {
        var me = this;
        window.checkRtType = function (rtTypeId) {
            JSOpen({
                id: 'pageconfigrttypepage',
                url: path + 'partials/compose/pageconfigrttype/main.html?rtType=' + rtTypeId,
                title: i18n.getKey('pageConfigRtType'),
                refresh: true
            })
        };
        me.items = [
            {
                name: 'name',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('name'),
                itemId: 'name',
                width: 500
            },
            {
                name: 'clazz',
                hidden: true,
                xtype: 'textfield',
                value: 'com.qpp.page.page.config.UnifiedPageConfig'
            },
            {
                name: 'format',
                xtype: 'combo',
                editable: false,
                width: 500,
                value: 'SVG',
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
                fieldLabel: 'page输出格式',
                itemId: 'format'
            },
            {
                name: 'context',
                width: 500,
                xtype: 'uxtreecombohaspaging',
                fieldLabel: i18n.getKey('上下文'),
                matchFieldWidth: false,
                itemId: 'context',
                store: Ext.create('CGP.compose.pageconfigrttype.store.RtTypeTreeStore'),
                displayField: 'name',
                valueField: '_id',
                editable: false,
                haveReset: true,
                allowBlank: true,
                infoUrl: composingPath + 'api/pageConfigs/rtTypes/{id}',
                multiselect: false,
                defaultColumnConfig: {
                    xtype: 'treecolumn',
                    width: 150,
                },
                treePanelConfig: {
                    rootVisible: false,
                    lines: true,
                    useArrows: true,
                },
                gotoConfigHandler: function () {
                    var me = this;
                    var rtTypeId = me.getValue();
                    JSOpen({
                        id: 'pageconfigrttypepage',
                        url: path + 'partials/compose/pageconfigrttype/main.html?rtType=' + rtTypeId,
                        title: i18n.getKey('pageConfigRtType'),
                        refresh: true
                    })
                },
                extraColumn: [
                    {
                        text: i18n.getKey('id'),
                        flex: 1,
                        dataIndex: '_id'
                    },
                ],
                showSelectColumns: [
                    {
                        dataIndex: '_id',
                        flex: 1,
                        text: i18n.getKey('id')
                    },
                    {
                        dataIndex: 'name',
                        text: i18n.getKey('name'),
                        flex: 2
                    }
                ],
                listeners: {
                    expand: function (treeCombo) {
                        treeCombo.store.load()
                    }
                },
                tipInfo: JSTransformHtml(JSCreateListDom(['<font color="red">该配置仅在模板配置中选择了预处理模板配置时才需要配置</font>',
                    '预处理模板中使用指定id的远程模板,加上请求参数会生成一个文件回来',
                    '请求参数的值,就是根据这里上下文配置来生成,上下文配置只是配置了个数据格式,具体数据的值,在Job生成配置中,根据订单信息动态生成'])),
            },
            {
                xtype: 'toolbar',
                color: 'black',
                width: '100%',
                bodyStyle: 'border-color:white;',
                border: '0 0 0 0',
                itemId: 'templateConfigToolBar',
                items: [
                    {
                        xtype: 'displayfield',
                        fieldLabel: false,
                        value: "<font style= ' color:green;font-weight: bold'>" + i18n.getKey('模板配置') + '</font>'
                    },
                    {
                        xtype: 'button',
                        itemId: 'help',
                        iconCls: 'icon_help',
                        componentCls: 'btnOnlyIcon',
                        tooltip: '根据模板配置来生成page,跟PC配置可以同时存在.<br>同时存在时,PC配置生成的数据会加入到模板指定的占位符中',
                    },
                    {
                        xtype: 'button',
                        itemId: 'button',
                        iconCls: 'icon_cancel',
                        count: 0,
                        componentCls: 'btnOnlyIcon',
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt;
                            var PCConfig = form.getComponent('PCConfig');
                            var templateConfig = form.getComponent('templateConfig');
                            if (PCConfig.disabled == true) {
                                Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('模板配置和PC配置必须有一个以上需要配置'));
                                return;
                            }
                            if (btn.count % 2) {
                                templateConfig.setDisabled(false);
                                templateConfig.show();
                                btn.setIconCls('icon_cancel');
                            } else {
                                templateConfig.setDisabled(true);
                                templateConfig.hide();
                                btn.setIconCls('icon_add');
                            }
                            btn.count++;
                        }
                    }
                ]
            },
            {
                xtype: 'templateconfigfieldset',
                name: 'templateConfig',
                itemId: 'templateConfig',
            },
            {
                xtype: 'toolbar',
                color: 'black',
                bodyStyle: 'border-color:white;',
                border: '0 0 0 0',
                itemId: 'pagePCGenerateConfigToolBar',
                items: [
                    {
                        xtype: 'displayfield',
                        fieldLabel: false,
                        value: "<font style= ' color:green;font-weight: bold'>" + i18n.getKey('PC配置') + '</font>'
                    },
                    {
                        xtype: 'button',
                        itemId: 'help',
                        iconCls: 'icon_help',
                        componentCls: 'btnOnlyIcon',
                        tooltip: '根据订单项中关联产品的PMVT的中PCS来生成page',
                    },
                    {
                        xtype: 'button',
                        itemId: 'button',
                        iconCls: 'icon_cancel',
                        componentCls: 'btnOnlyIcon',
                        count: 0,
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt;
                            var PCConfig = form.getComponent('PCConfig');
                            var templateConfig = form.getComponent('templateConfig');
                            if (templateConfig.disabled == true) {
                                Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('模板配置和PC配置必须存在一个以上配置'));
                                return;
                            }
                            PCConfig.setDisabled(!(btn.count % 2));
                            if (btn.count % 2) {
                                PCConfig.setDisabled(false);
                                PCConfig.show();
                                btn.setIconCls('icon_cancel');
                            } else {
                                PCConfig.setDisabled(true);
                                PCConfig.hide();
                                btn.setIconCls('icon_add');
                            }
                            btn.count++;
                        }
                    },
                ]
            },
            {
                xtype: 'pcconfigfieldset',
                itemId: 'PCConfig',
                name: 'pagePCGenerateConfig',
            },
            {
                xtype: 'descriptionPageConfig',
                name: 'descriptionPageConfigs',
                itemId: 'descriptionPageConfigs',
                width: '100%',
            }
        ];
        me.callParent();
    }
})
