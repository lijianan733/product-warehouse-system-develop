/**
 * 项目用到的form的内置类,提供form基本的功能.
 *
 * @class Ext.ux.form.Basic
 * @extends Ext.form.Basic
 * form中的输入组件，可以通过diySetValue,diyGetvalue来自定义获取设置值
 */
Ext.define('Ext.ux.form.Basic', {
    extend: 'Ext.form.Basic'

    /* @private */
    ,
    _models: new Ext.util.MixedCollection(),
    _rawModels: new Ext.util.MixedCollection()

    ,
    mode: {
        creating: 'creating',
        editing: 'editing',
        readonly: 'readonly'
    }

    ,
    currentMode: 'editing'

    ,
    changeMode: function (m) {
        var me = this;
        //在新建时点击保存按钮后，是否对页面再次刷新,默认为true进行刷新
        if (me.owner.isRefreshField == false) {
            if (this.currentMode != this.mode[m]) {
                this.currentMode = this.mode[m];
                if (this.currentMode == "editing")
                    me.owner.fireEvent("editing");
            }
        } else {
            if (this.currentMode != this.mode[m]) {
                this.currentMode = this.mode[m];
                if (Ext.isArray(this._configData))
                    this.loadConfigData(this._configData);
                if (this.currentMode == "editing")
                    me.owner.fireEvent("editing");
            }
        }
        me.checkMultiLanguage(m);
    }

    ,
    /**
     * 根据模式来判断是否显示多语言操作按钮
     */
    checkMultiLanguage: function (mode) {
        var me = this;
        //是否需要多语言
        var record = me._models.get(me.model);
        var toolbar = me.owner.getDockedItems('[itemId=toolbar]')[0];
        if (toolbar) {
            var multiLanguageBtn = toolbar.getComponent('btnMultiLanguage');
            if (mode == 'editing') {
                multiLanguageBtn.checkIsNeedMultiLanguage(record.getId(), record.get('clazz'));
            } else {
                multiLanguageBtn.hide();
            }
        }
    },
    loadForm: function (options) {
        return this.doAction('uxload', options);
    }

    ,
    submitForm: function (options) {
        options = options || {};

        return this.doAction('uxsubmit', options);
    },
    createNewForm: function () {
        var me = this;
        me.changeMode(me.mode.creating);
        Ext.Array.forEach(me.model, function (m) {
            var model = Ext.ModelManager.getModel(m);
            me.loadModel(model.create());
        });
    },
    copyForm: function () {
        var me = this;
        me.changeMode(me.mode.creating);
        me._rawModels.each(function (m) {
            var rec = m.copy();
            rec.setId(null);
            Ext.data.Model.id(rec);
            me.loadModel(rec);
        });
    }

    ,
    clearInvalid: function () {
        var me = this;
        me.owner.msgPanel.hide();
        me.getFields().each(function (f) {
            f.clearInvalid();
        });
    }

    ,
    resetForm: function () {
        var me = this;
        me.clearInvalid();
        me._rawModels.each(function (m) {
            me.setValuesByModel(m);
        });
    }

    /*
     * 读取model数据到form
     */
    ,
    loadModel: function (model) {
        var me = this;
        me.clearInvalid();
        if (me.currentMode == 'editing' && me.owner.afterLoadDeal) {//在编辑状态时，对模型里加载的数据进行调整
            me.owner.afterLoadDeal(model);
        }

        function setModel(m) {
            if (me._models.containsKey(m.modelName))
                me._models.replace(m.modelName, m);
            else
                me._models.add(m.modelName, m);
            if (me._rawModels.containsKey(m.modelName))
                me._rawModels.replace(m.modelName, m.copy());
            else
                me._rawModels.add(m.modelName, m.copy());
            me.setValuesByModel(m);
            me.owner.fireEvent("afterload", m, me.owner);
        }

        if (Ext.isArray(model)) {
            for (var m in model) {
                setModel(m);
            }
        } else
            setModel(model);
    }

    ,
    updateModel: function (modelName) {
        var me = this;
        me._models.each(function (m) {
            if (Ext.isEmpty(modelName) || modelName == m.modelName) {
                var val = {};
                val = me.getValuesByModel(m.modelName);
                m.beginEdit();
                m.set(val);
                m.endEdit();
            }
        });
        return this;
    }

    ,
    getModel: function (modelName) {
        var me = this;
        if (!Ext.isEmpty(modelName))
            return me._models.get(modelName);
        else {
            var lst = [];
            Ext.Array.forEach(me.model, function (m) {
                lst.push(me._models.get(m));
            });
            return lst;
        }
    }

    /**
     * 只给相应的类的字段赋值
     * @param {Ext.data.Model} model 要赋值给form的model
     * @method setValuesByModel
     * @return {Ext.form.Basic} The Ext.form.Basic
     */
    ,
    setValuesByModel: function (model) {
        var fields = this.getFields();
        var items = null;
        var setValueFun = function (field) {
            var fieldValue = model.get(field.getName().substring(model.modelName.length + 1));
            if (field.diySetValue) {//如果有自定义的设置值方式，优先使用
                field.diySetValue(fieldValue);
            } else {
                if (field.xtype == 'gridfield' || field.xtype == 'gridfieldwithcrud') {
                    field.setSubmitValue(fieldValue);
                } else if (field.xtype == 'treecombo' && field.useRawValue) {
                    field.setRawValue(fieldValue);
                } else if (field.xtype == 'gridfieldselect') {
                    field.setSubmitValue(fieldValue);
                } else if (field.xtype == 'singlegridcombo') {
                    field.setSingleValue(fieldValue);
                } else if (field.xtype == 'emailsfield') {
                    field.setSubmitValue(fieldValue);
                } else if (field.xtype == 'radiogroup') {
                    var str = field.getName().substring(model.modelName.length + 1);
                    var object = JSON.parse('{"' + str + '":"' + model.get(str) + '" }');
                    field.setValue(object);
                } else if (field.xtype == 'symbol') {
                    field.setSubmitValue(model.get("symbolLeft"), model.get("symbolRight"));
                } else if (field.xtype == "backgroundfacegrid") {
                    field.setSubmitValue(fieldValue);
                } else if (field.xtype == "valueexfield") {
                    field.setValue(fieldValue);
                } else if (field.xtype == 'checkboxgroup') {
                    var setValueName = field.items.items[0].name;
                    var setValueData = {};
                    setValueData[setValueName] = fieldValue;
                    field.setValue(setValueData);
                } else {
                    //如果数据是字符串需要转成数字
                    if (!Ext.isEmpty(field.valIsString) && field.valIsString) {
                        field.setValue(parseInt(fieldValue));
                    } else {
                        field.setValue(fieldValue);
                    }
                }
            }
        };
        if (this.owner.useForEach == false) {
            items = fields.filterBy(function (item) {
                return item.getName().match(new RegExp("^" + model.modelName + "."));
            }, this);
            items.each(setValueFun, this);
        } else {
            items = this.owner.items.items.map(function (item) {
                if (item.getName().match(new RegExp("^" + model.modelName + ".")) != -1) {
                    return item;
                }
            });
            items.forEach(setValueFun);
        }
        return this;
    }

    /**
     * 只获取对应类的字段的值
     * @param {String} modelName 类名
     * @method getValuesByModel
     * @return {object} 获取到的对象
     */
    ,
    getValuesByModel: function (modelName, notAllowEmpty) {
        if (this.owner.diyGetValue) {
            return this.owner.diyGetValue();
        } else {
            var fields = this.getFields(),
                ret = {};
            var getValueFun = function (field) {
                if (field.getName()) {
                    var val;
                    if (field.diyGetValue) {
                        val = field.diyGetValue();
                    } else {
                        if (field.xtype == 'gridcombo') {
                            val = field.getArrayValue();
                        } else if (field.xtype == 'gridfield' || field.xtype == 'gridfieldwithcrud') {
                            if (field.isDisabled() == true) {
                                val = [];
                            } else {
                                val = field.getSubmitValue();
                            }
                        } else if (field.xtype == 'singlegridcombo') {
                            val = field.getSingleValue();
                        } else if (field.xtype == 'symbol') {
                            val = field.getSubmitValue();
                        } else if (field.xtype == 'emailsfield') {
                            val = field.getSubmitValue();
                        } else if (field.xtype == 'gridfieldselect') {
                            val = field.getSubmitValue();
                        } else if (field.xtype == "backgroundfacegrid") {
                            val = field.getSubmitValue();
                        } else if (field.xtype == 'radiogroup') {
                            val = field.getValue()[field.getName().substring(modelName.length + 1)];
                        } else if (field.xtype == 'checkboxgroup') {
                            val = [];
                            Ext.Array.each(field.getChecked(), function (item) {
                                val.push(item.inputValue);
                            })
                        } else {
                            //如果数字需要转成字符串
                            if (!Ext.isEmpty(field.valIsString) && field.valIsString) {
                                val = field.getValue().toString();
                            } else {
                                val = field.getValue();
                            }
                        }
                    }
                    if (!Ext.isEmpty(val) || !notAllowEmpty) {
                        ret[field.getName().substring(modelName.length + 1)] = val;
                    }
                }
            };
            if (this.owner.useForEach == false) {
                var items = fields.filterBy(function (item) {
                    if (item.disabled == false) {
                        return item.getName().match(new RegExp("^" + modelName + "."));
                    } else {
                        //用模型来加载处理数据,disabled的字段直接赋值为null
                        ret[item.getName().substring(modelName.length + 1)] = null;
                        return false;
                    }
                }, this);
                items.each(getValueFun, this);
            } else {
                var items = [];
                this.owner.items.items.map(function (item) {
                    if (item.disabled == false) {
                        if (item.getName().match(new RegExp("^" + modelName + ".")) != -1) {
                            items.push(item);
                        }
                    } else {
                        //用模型来加载处理数据,disabled的字段直接赋值为null
                        if (item.getName().match(new RegExp("^" + modelName + ".")) != -1) {
                            ret[item.getName().substring(modelName.length + 1)] = null;
                        }
                    }
                });
                items.forEach(getValueFun);
            }
            return ret;
        }
    },
    /*isValid: function () {
        this.owner.msgPanel.hide();
        var isValid = this.callParent(arguments),
            errors = {};
        if (!isValid) {
            this.getFields().each(function (f) {
                if (!f.isValid()) {
                    errors[f.getFieldLabel()] = f.getErrors();
                }
            });
            this.showErrors(errors);
        }
        return isValid;
    },*/
    isValid: function () {
        this.owner.msgPanel.hide();
        if (this.owner.isValidForItems == true) {//以form.items.items为遍历
            var isValid = true,
                errors = {};
            this.owner.items.items.forEach(function (f) {
                if (!f.isValid()) {
                    var errorInfo = f.getErrors();
                    if (Ext.isObject(errorInfo) && !Ext.Object.isEmpty(errorInfo)) {
                        errors = Ext.Object.merge(errors, errorInfo);
                    } else {
                        errors[f.getFieldLabel()] = errorInfo;
                    }
                    isValid = false;

                }
            });
            isValid ? null : this.showErrors(errors);
            return isValid;
        } else {//以form.getFields为遍历
            var isValid = this.callParent(arguments),
                errors = {};
            if (!isValid) {
                this.getFields().each(function (f) {
                    if (!f.isValid()) {
                        errors[f.getFieldLabel()] = f.getErrors();
                    }
                });
            }
            isValid ? null : this.showErrors(errors);
            return isValid;
        }
    }

    /**
     * 在信息面板显示错误信息
     * @method showErrors
     * @param {Object} errors {错误:错误信息...}
     */
    ,
    showErrors: function (errors) {
        var me = this;

        function getErrHtml(errs) {
            var html = "<ul style='color:#BA1717'>";

            function renderLi(arr) {
                var ret = "";
                for (var i = 0; i < arr.length; i++) {
                    ret += "<span>" + arr[i] + "</span>";
                }
                return ret;
            };

            function findField(name) {
                return me.getFields().findBy(function (f) {
                    return f.getName().match(new RegExp(name + '$'));
                });
            }

            if (Ext.isString(errs)) {
                Ext.Array.forEach(errs.split('|'), function (e) {
                    if (!Ext.isEmpty(e)) {
                        var f = e.split(':');
                        if (f.length > 1) {
                            var t = f[0],
                                field = findField(t);
                            if (field) {
                                t = field.getFieldLabel();
                                field.setActiveError(f[1]);
                            }
                            html += "<li>" + t + ":<span>" + f[1] + "</span></li>";
                        } else
                            html += "<li><span>" + e + "</span></li>";
                    }
                });
            } else {
                for (var v in errs) {
                    if (!Ext.isEmpty(errs[v])) {
                        html += "<li>" + v + ":<span>" + renderLi(errs[v]) + "</span></li>";
                    }
                }
            }
            html += "</ul>";
            return html;
        };
        var html = getErrHtml(errors);
        if (me.owner.ownerCt.xtype == 'tabpanel') {
            me.owner.ownerCt.getActiveTab().msgPanel.update(html);
            me.owner.ownerCt.getActiveTab().msgPanel.show();
        } else {
            me.owner.msgPanel.update(html);
            me.owner.msgPanel.show();
        }
    }

    ,
    loadConfigData: function (records) {
        this._configData = records;
        var o = this.owner;
        o.suspendLayouts();
        o.items.each(function (i) {
            o.remove(i);
        });

        Ext.each(records, function (item) {
            this.addColumn(item.data);
        }, this);
        o.resumeLayouts(true);
    }

    /* @protected */
    ,
    addColumn: function (obj) {
        var me = this,
            cfg;
        try {
            if (Ext.isObject(obj['configuration']))
                cfg = obj['configuration'];
            else {
                if (!obj['visible']) return;
                eval('cfg = {' + obj['configuration'] + '}');
                cfg.fieldLabel = obj['headerText'];
                cfg.name = obj['dataField'];
                cfg.xtype = obj['xtype'];
                cfg.itemId = obj['itemId'];
                cfg.hidden = false;
            }
        } catch (e) {
            //<debug>
            Ext.Error.raise("Error in Ext.ux.form.Basic's addColumn");
            //</debug>
        }
        var cmp = Ext.clone(this.owner.fieldDefaults);
        Ext.merge(cmp, cfg || {});
        Ext.Array.forEach(me.owner._items, function (i) {
            if (i.itemId == cmp.itemId) {
                cmp = Ext.merge(cmp, i);//不应该覆盖掉自定义的配置
            }
        });
        if (me.currentMode == me.mode.editing && cfg.readonly)
            cmp.xtype = 'uxdisplayfield';
        //cmp.hidden = me.currentMode != me.mode.editing && cfg.insertVisible === false;
//        cmp.width = cmp.width * (cmp.colspan || 1);
        if (cfg.name)
            cmp.name = cfg.name.indexOf('.') > 0 || Ext.isEmpty(me.model) ? cfg.name : me.model[0] + '.' + cfg.name;

        var item = Ext.ComponentManager.create(cmp);
        me.owner.add(item);
    }
})
