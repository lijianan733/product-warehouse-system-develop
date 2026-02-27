Ext.define('Ext.ux.form.action.Submit', {
    extend: 'Ext.form.action.Action',
    alias: 'formaction.uxsubmit',

    type: 'submit',
    callbackcount: 0,
    /**
     * @cfg {Boolean} [clientValidation=true]
     * Determines whether a Form's fields are validated in a final call to {@link Ext.form.Basic#isValid isValid} prior
     * to submission. Pass false in the Form's submit options to prevent this.
     */

    // inherit docs
    run: function () {
        var me = this;
        if (me.clientValidation === false || me.form.isValid()) {
            me.doSubmit();
        } else {
            // client validation failed
            me.failureType = Ext.form.action.Action.CLIENT_INVALID;
            me.form.afterAction(me, false);
        }
    },

    /**
     * @private
     * Performs the submit of the form data.
     */
    doSubmit: function () {
        var me = this;
        me.mask = me.form.owner.setLoading(true);
        me.form.updateModel();
        me.form.owner.fireEvent("beforesubmit", me.form.getModel(me.form.model), me.form.owner);
        Ext.Array.forEach(me.form.model, function (m) {
            me.form.getModel(m).save({
                callback: me.onCallback
                , scope: this
            });
        }, me);
    }

    /**
     * @private
     */
    , onCallback: function (data, operation, success) {
        var me = this;
        me.callbackcount++;
        if (me.callbackcount == me.form.model.length) {
            me.mask.hide();
        }
        if (success) {
            if (me.form.owner.model == 'qpp.model.Resource') {
                if (top.resStore)
                    top.resStore.add(data);
            }
            me.form.owner.toEditMode();
            me.form.loadModel(data);
            Ext.Msg.alert(me.form.owner.formText.prompt, me.form.owner.formText.saveSuccess, function () {
                var uxEditPage = me.form.owner.ownerCt;
                var id = data.getId();
                if (uxEditPage) {
                    var mainPageId = uxEditPage.block + 'page';//管理页面的id
                    var editPageId = uxEditPage.block + '_edit';//管理页面的id
                    var tabs = top.Ext.getCmp(uxEditPage.outTabsId);
                    if (tabs) {
                        var editPage = tabs.getComponent(editPageId);
                        if (editPage) {
                            var title = editPage.title;
                            if (title.indexOf(i18n.getKey('create')) != -1) {
                                title = title.replace(i18n.getKey('create'), i18n.getKey('edit'));
                                title = title + '(' + id + ')';
                                editPage.setTitle(title);
                            }
                        }
                        if (uxEditPage.outTabsId) {
                            if (tabs) {
                                var mainPage = tabs.getComponent(mainPageId);
                                if (mainPage && uxEditPage.returnMainPage == true) {
                                    if (mainPage) {//没找到管理页或者管理页已经被关掉了的情况就不做处理
                                        var url = mainPage.url;
                                        var idProperty = data.idProperty;//同模型获取主键的key
                                        var search = new URL(url).search;
                                        if (Ext.isEmpty(search)) {
                                            url += '?' + idProperty + '=' + id;
                                        } else {
                                            if (url.match(idProperty)) {//已经有旧的该参数
                                                var reg = new RegExp("(^|&)" + idProperty + "=([^&]*)(&|$)", "i");
                                                var r = url.match(reg);
                                                var oldValue = unescape(decodeURIComponent(r[2]));
                                                url = url.replace(oldValue, id);
                                            } else {
                                                url += '&' + idProperty + '=' + id;
                                            }
                                        }
                                        JSOpen({
                                            id: mainPageId,
                                            url: url,
                                            refresh: true
                                        });
                                    }
                                }
                            }
                        }
                    }
                }
            });
            me.form.owner.ownerCt.fireEvent("afterload", me.form.owner.ownerCt, 'ss');
        } else {
            var msg = Ext.ux.util.getMsg(operation);
            if (operation.error.status != 401) {
                if (msg && /^invalid/.test(msg)) {
                    msg = msg.substring(8);
                    me.form.showErrors(msg);
                } else {
                 /*   Ext.ux.util.prompt(msg);*/
                }
            }

        }
        if (me.callback)
            me.callback(data, operation, success);

    }
});
