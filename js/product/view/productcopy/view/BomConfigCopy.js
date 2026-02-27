/**
 * @author xiu
 * @date 2024/1/4
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productcopy.view.ResultPage',
    'CGP.product.view.productcopy.view.BomConfigSelectProductConfigVersions'
])
Ext.define('CGP.product.view.productcopy.view.BomConfigCopy', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.bom_config_copy',
    layout: 'fit',
    autoScroll: true,
    isPreviousStep: false,
    setShowCountForm: function (formGather, stepCount) {
        const panel = this;
        formGather.forEach(item => {
            const form = panel.getComponent(item);
            form.setVisible(false);
        })

        const showForm = panel.getComponent(formGather[stepCount]);
        showForm.setVisible(true);
    },
    setShowBtn: function (btn, stepCount) {
        const tools = btn.ownerCt,
            submit = tools.getComponent('submit'),
            nextStep = tools.getComponent('nextStep'),
            previousStep = tools.getComponent('previousStep'),
            showStepCount = tools.getComponent('showStepCount'),
            stepCountGather = {
                0: function () {
                    submit.setVisible(true);
                    nextStep.setVisible(false);
                    previousStep.setVisible(false);
                },
            }

        stepCountGather[stepCount]();
        showStepCount.diySetValue(stepCount, 1);
    },
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.product.view.productcopy.controller.Controller'),
            defaults = Ext.create('CGP.product.view.productcopy.defaults.ProductcopyDefaults'),
            statusGather = {
                1: JSCreateFont('grey', true, '草稿'),
                2: JSCreateFont('#cf4c35', true, '测试'),
                3: JSCreateFont('green', true, '上线'),
            },
            {config, test} = defaults,
            {
                name,
                isSku,
                bomId,
                websiteId,
                productId,
                stepCount,
                bomConfigData,
                versionProductAttributeId,
            } = config;

        isSku = isSku === 'true';

        me.tbar = [
            {
                xtype: 'button',
                itemId: 'previousStep',
                iconCls: 'icon_previous_step',
                text: i18n.getKey('上一步'),
                hidden: true,
                handler: function (btn) {
                    stepCount -= 1;
                    me.isPreviousStep = true;

                    var panel = btn.ownerCt.ownerCt,
                        formGather = ['BomConfigSelectProductConfigVersions'];

                    panel.setShowCountForm(formGather, stepCount);
                    panel.setShowBtn(btn, stepCount);
                }
            },
            {
                xtype: 'button',
                itemId: 'nextStep',
                iconCls: 'icon_next_step',
                text: i18n.getKey('下一步'),
                hidden: true,
                handler: function (btn) {
                    me.isPreviousStep = false;

                    var panel = btn.ownerCt.ownerCt,
                        formGather = ['BomConfigSelectProductConfigVersions'],
                        form = panel.getComponent(formGather[stepCount]);

                    if (form.isValid()) {
                        stepCount += 1;
                        panel.setShowCountForm(formGather, stepCount);
                        panel.setShowBtn(btn, stepCount);
                    }
                }
            },
            {
                xtype: 'button',
                itemId: 'submit',
                iconCls: 'icon_save',
                text: i18n.getKey('确认'),
                width: 80,
                getType: 'ALL',
                handler: function (btn) {
                    var panel = btn.ownerCt.ownerCt,
                        tools = btn.ownerCt,
                        submitCreate = tools.getComponent('submitCreate'),
                        previousStep = tools.getComponent('previousStep'),
                        {getType} = btn,
                        formGather = ['BomConfigSelectProductConfigVersions'],
                        form = panel.getComponent(formGather[stepCount]), //当前页
                        resultPage = panel.getComponent('resultPage'),
                        value = form.diyGetValue(),
                        showGather = [resultPage, submitCreate],
                        hideGather = [btn, previousStep];

                    if (form.isValid()) {
                        function changeValueType(result) {
                            result.websiteId = websiteId;
                            result.productId = +result.productId;
                            if (result.versionedProductAttributeId) {
                                result.versionedProductAttributeId = +result.versionedProductAttributeId;
                            } else {
                                delete result.versionedProductAttributeId;
                            }
                            return result;
                        }

                        const getTypeGather = {
                                ALL: function () {
                                    form.setVisible(false);
                                    return value;
                                },
                                ATTRIBUTE_VERSION: function () {
                                    var result = {};

                                    formGather.forEach(item => {
                                        const formItem = panel.getComponent(item),
                                            value = formItem.diyGetValue ? formItem.diyGetValue() : formItem.getValue();
                                        result = Ext.Object.merge(result, value);
                                        formItem.setVisible(false);
                                    })
                                    return result;
                                }
                            },
                            result = changeValueType(getTypeGather[getType]()),
                            newResult = Ext.Object.merge(result, {
                                websiteId: 11,
                                productId: productId,
                                bomConfigIds: [+bomId]
                            });

                        showGather.forEach(item => item.setVisible(true));
                        hideGather.forEach(item => item.setVisible(false));
                        resultPage.diySetValue(newResult);
                    }
                }
            },
            {
                xtype: 'fieldcontainer',
                itemId: 'submitCreate',
                hidden: true,
                layout: 'hbox',
                defaults: {
                    ui: 'default-toolbar-small',
                    margin: '0 10 0 5',
                },
                items: [
                    {
                        xtype: 'button',
                        itemId: 'previousStep',
                        iconCls: 'icon_previous_step',
                        text: i18n.getKey('上一步'),
                        handler: function (btn) {
                            me.isPreviousStep = true;

                            var panel = btn.ownerCt.ownerCt.ownerCt,
                                tools = btn.ownerCt.ownerCt,
                                submit = tools.getComponent('submit'),
                                previousStep = tools.getComponent('previousStep'),
                                submitCreate = btn.ownerCt,
                                formGather = ['BomConfigSelectProductConfigVersions'],
                                showForm = panel.getComponent(formGather[stepCount]),
                                hideForm = panel.getComponent('resultPage'),
                                showGather = [submit, showForm],
                                hideGather = [submitCreate, hideForm];

                            // 如果是进行到第一步之后的 就渲染上一步功能出来
                            (stepCount > 1) && showGather.push(previousStep);
                            showGather.forEach(item => item.setVisible(true));
                            hideGather.forEach(item => item.setVisible(false));

                            bomId && previousStep.setVisible(false);
                        }
                    },
                    {
                        xtype: 'button',
                        itemId: 'submitCreate',
                        iconCls: 'icon_save',
                        text: i18n.getKey('确认生成'),
                        width: 80,
                        handler: function (btn) {
                            var tools = btn.ownerCt,
                                panel = btn.ownerCt.ownerCt.ownerCt,
                                form = panel.getComponent('resultPage'),
                                createNewMaterial = tools.getComponent('createNewMaterial'),
                                result = form.diyGetValue();

                            if (form.isValid()) {
                                delete result.strategyInfo;
                                delete result.productInfo;
                                result.impressionCopy = true;
                                result.createNewMaterial = createNewMaterial.getValue();

                                const url = adminPath + 'api/versionProductAttributes/copy/bomId' +
                                    '?productId=' + productId +
                                    '&bomId=' + bomId;

                                controller.asyncEditQuery(url, result, false, function (require, success, response) {
                                    if (success) {
                                        var responseText = Ext.JSON.decode(response.responseText);
                                        if (responseText.success) {
                                            controller.copyBackCall(productId);
                                            me.ownerCt.close();
                                        }
                                    }
                                }, true)
                            }
                        }
                    },
                    {
                        xtype: 'displayfield',
                        labelWidth: 35,
                        value: JSCreateFont('green', true, '(总览已填写数据)')
                    },
                    {
                        xtype: 'displayfield',
                        margin: '3 2 0 15',
                        value: '是否创建新物料: '
                    },
                    {
                        xtype: 'togglebutton',
                        itemId: 'createNewMaterial',
                        name: 'createNewMaterial',
                        margin: '0 0 -5 5',
                        value: JSGetQueryString('createNewMaterial') === 'true'
                    }
                ],
                listeners: {
                    show: function (comp) {
                        const toolbar = comp.ownerCt,
                            showStepCount = toolbar.getComponent('showStepCount');
                        showStepCount.setVisible(false);
                    },
                    hide: function (comp) {
                        const toolbar = comp.ownerCt,
                            showStepCount = toolbar.getComponent('showStepCount');
                        showStepCount.setVisible(true);
                    }
                }
            },
            {
                xtype: 'displayfield',
                itemId: 'showStepCount',
                diySetValue: function (data, upLine) {
                    const me = this;
                    me.setValue(JSCreateFont('green', true, `${data + 1}/${upLine}`));
                },
                listeners: {
                    afterrender: function (comp) {
                        comp.diySetValue(stepCount, 1);
                    }
                }
            }
        ];

        me.items = [
            {
                xtype: 'bom_config_select_product_config_versions',
                name: 'BomConfigSelectProductConfigVersions',
                itemId: 'BomConfigSelectProductConfigVersions',
                hidden: true,
                controller: controller,
                params: {
                    bomId,
                    productId,
                    statusGather,
                },
                listeners: {
                    afterrender: function (comp) {
                        comp.setVisible(true);
                    }
                }
            },
            {
                xtype: 'result_page',
                name: 'resultPage',
                itemId: 'resultPage',
                hidden: true,
                isBomCopy: true,
                controller: controller,
                params: {
                    statusGather,
                    versionProductAttributeId
                }
            },
        ];
        me.callParent();
    },
})