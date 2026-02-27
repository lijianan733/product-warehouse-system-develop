/**
 * @author xiu
 * @date 2023/12/8
 */
Ext.define('Ext.ux.form.field.CreateNextStepWindow', {
    extend: 'Ext.window.Window',
    alias: 'widget.createNextStepWindow',
    title: i18n.getKey('window'),
    margin: 0,
    layout: 'fit',
    formConfig: null,
    bbarConfig: null,
    modal: true,
    constrain: true,
    autoScroll: true,
    pageCount: 0, //记录当前页
    returnValueType: 'object', //返回值类型  object/array
    getPageItemGather: function () {
        var me = this,
            result = [],
            {pageItemGather} = me

        pageItemGather.forEach((item, index) => {
            result.push(Ext.Object.merge(item, {
                hidden: index,
                disabled: index
            }))
        })
        return result;
    },
    setPageIndexShow: function () {
        var me = this,
            {pageCount} = me,
            form = me.getComponent('form'),
            items = form.items.items;

        items.forEach((item, index) => {
            var isShow = index === pageCount;
            item.setVisible(isShow);
            item.setDisabled(!isShow);
        })

        me.setBtnIndexShow();
        me.setStepScopeIndex();
    },
    setBtnIndexShow: function () {
        var me = this,
            {pageCount, pageItemGather} = me,
            pageLength = pageItemGather.length - 1,
            bbar = me.getDockedItems('toolbar[dock="bottom"]')[0],
            lastStepBtn = bbar.getComponent('lastStep'),
            saveBtn = bbar.getComponent('save'),
            nextStepBtn = bbar.getComponent('nextStep'),
            isShowNextStepBtn = pageLength > pageCount,
            isShowLastStepBtn = pageCount > 0,
            isShowSaveBtn = pageLength === pageCount,
            showGather = [
                {
                    comp: lastStepBtn,
                    isVisible: isShowLastStepBtn,
                    isDisable: isShowLastStepBtn
                },
                {
                    comp: saveBtn,
                    isVisible: isShowSaveBtn,
                    isDisable: isShowSaveBtn
                },
                {
                    comp: nextStepBtn,
                    isVisible: isShowNextStepBtn,
                    isDisable: isShowNextStepBtn
                }
            ];

        showGather.forEach(item => {
            var {isVisible, isDisable} = item;
            item.comp.setVisible(isVisible);
            item.comp.setDisabled(!isDisable);
        })
    },
    setStepScopeIndex: function () {
        var me = this,
            {pageCount} = me,
            bbar = me.getDockedItems('toolbar[dock="bottom"]')[0],
            stepScope = bbar.getComponent('stepScope');

        stepScope.diySetValue();
    },
    getAllPageValue: function () {
        var me = this,
            form = me.getComponent('form'),
            items = form.items.items;

        // 解锁所有页面
        items.forEach(item => {
            item.setDisabled(false);
        })

        return me.diyGetValue();
    },
    initComponent: function () {
        var me = this,
            {returnValueType} = me,
            pageItem = me.getPageItemGather();

        me.items = [
            Ext.Object.merge({
                xtype: 'errorstrickform',
                itemId: 'form', //与setPageIndexShow方法强绑定 不能修改itemId
                defaults: {
                    margin: '10 25 5 25',
                    width: 350,
                    allowBlank: false,
                },
                diyGetValue: function () {
                    var me = this,
                        items = me.items.items,
                        returnTypeGather = {
                            object: function () {
                                var result = {};
                                items.forEach(item => {
                                    var {name} = item;
                                    item.setDisabled(false);
                                    result[name] = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                })
                                return result;
                            },
                            array: function () {
                                var result = [];
                                items.forEach(item => {
                                    item.setDisabled(false);
                                    result.push(item.diyGetValue ? item.diyGetValue() : item.getValue());
                                })
                                return result;
                            },
                        }

                    return returnTypeGather[returnValueType]();
                },
                diySetValue: function (data) {
                    var me = this,
                        items = me.items.items,
                        dataType = Ext.isArray(data) ? 'array' : 'object',
                        returnTypeGather = {
                            object: function () {
                                items.forEach(item => {
                                    var {name} = item;
                                    if (data[name]) {
                                        item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name]);
                                    }
                                })
                            },
                            array: function () {
                                items.forEach((item, index) => {
                                    if (data[index]) {
                                        item.diySetValue ? item.diySetValue(data[index]) : item.setValue(data[index]);
                                    }
                                })
                            }
                        }

                    returnTypeGather[dataType]()
                },
                items: pageItem
            }, me.formConfig)
        ];

        me.bbar = Ext.Object.merge({
            xtype: 'bottomtoolbar',
            lastStepBtnCfg: {
                text: i18n.getKey('上一步'),
                itemId: 'lastStep',
                hidden: true,
                handler: function (btn) {
                    var me = btn.ownerCt.ownerCt;

                    me.pageCount--;
                    me.setPageIndexShow();
                }
            },
            nextStepBtnCfg: {
                xtype: 'displayfield',
                hidden: false,
                itemId: 'stepScope',
                value: JSCreateFont('green', true, '1/3'),
                diySetValue: function () {
                    var _me = this,
                        {pageCount} = me,
                        form = me.getComponent('form'),
                        pageLength = form.items.items.length;

                    console.log(pageLength)
                    _me.setValue(JSCreateFont('green', true, `${pageCount + 1}/${pageLength}`));
                },
                listeners:{
                    afterrender: function () {
                        var _me = this;
                        _me.diySetValue();
                    }
                }
            },
            saveBtnCfg: {
                text: i18n.getKey('下一步'),
                iconCls: 'icon_next_step',
                itemId: 'nextStep',
                hidden: false,
                handler: function (btn) {
                    var me = btn.ownerCt.ownerCt,
                        form = me.getComponent('form'),
                        formValue = form.getValues();

                    if (form.isValid()) {
                        me.pageCount++;
                        me.setPageIndexShow();
                    }
                }
            },
            cancelBtnCfg: {
                text: i18n.getKey('确认'),
                iconCls: 'icon_save',
                itemId: 'save',
                hidden: true,
                handler: function (btn) {
                    var me = btn.ownerCt.ownerCt,
                        form = me.getComponent('form'),
                        formValue = me.getAllPageValue();

                    if (form.isValid()) {
                        console.log(formValue);
                        me.close();
                    }
                }
            }
            /*cancelBtnCfg: {
                text: i18n.getKey('set'),
                hidden: true,
                handler: function (btn) {
                    var me = btn.ownerCt.ownerCt,
                        form = me.getComponent('form'),
                        object = {
                            "one": {
                                "text": "123"
                            },
                            "two": {
                                "number": 23
                            },
                            "three": {
                                "boolean": true
                            },
                            "four": {
                                "text": "four"
                            }
                        },
                        array = [
                            {
                                "text": "1"
                            },
                            {
                                "number": 1
                            },
                            {
                                "boolean": true
                            },
                            {
                                "text": "four233"
                            }
                        ]

                    me.diySetValue(object);
                }
            }*/
        }, me.bbarConfig);

        me.callParent();
    },
    diyGetValue: function () {
        var me = this,
            form = me.getComponent('form');

        return form.diyGetValue();
    },
    diySetValue: function (data) {
        var me = this,
            form = me.getComponent('form');

        form.diySetValue(data);
    },
    isValid: function (comp) {
        var items = comp.items.items;
        return items.every(item => {
            return item.isValid() === true;
        })
    },
})