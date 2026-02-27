/**
* 给form新增加用store提交的动作
* @class Ext.ux.form.action.StoreSubmit
* @extends Ext.form.action.Action
*/
Ext.define('Ext.ux.form.action.StoreSubmit', {

    extend: 'Ext.form.action.Action'

    , alias: 'formaction.storesubmit'

    , type: 'submit'

    , clientValidation: true

    , reset: true

    , saveUrl: 'Common/SaveModel'

    /**
    * @private
    */
    , run: function () {
        var form = this.form;
        if (this.clientValidation === true) {
            if (!form.hasListener('validationSucess')) {
                form.on('validationSucess', this.doSubmit, this);
            }
            form.isValid();
        } else {
            this.doSubmit()
        }
    }


    /**
    * @private
    * 提交数据
    */
    , doSubmit: function () {
        var me = this,
        formPanel = me.form.owner,
        store = formPanel.stores,
        removed,
        result = [];
        if (formPanel.action == 'confirm') {
            return;
        }
        for (var i in store) {
            store[i].each(function (item) {
                if (item.status != "load") {
                    result.push({ Action: item.status, Target: Ext.encode(item.getData()), TypeName: item.modelName, OperateType: item.OperateType });
                }
            }, this);
            removed = store[i].getRemovedRecords();
            for (var a = 0; a < removed.length; a++) {
                result.push({ Action: removed[a].status, Target: removed[a].getData(), TypeName: removed[a].modelName, OperateType: removed[a].OperateType });
            }
        }
        Ext.ux.Ajax.request({
            url: this.saveUrl,
            jsonData: result,
            method: 'POST',
            scope: this,
            success: this.onSuccess,
            failure: this.onFailure,
            callback: this.callback
        })
    }



    /**
    * @private
    * 提交成功时
    */
    , onSuccess: function (response, options) {
        var form = this.form,
            success = true,
            result = Ext.JSON.decode(response.responseText);
        if (!result.success) {
            if (result.data) {
                form.showTotalErrors({ '提交失败': result.data });
            }
            this.failureType = Ext.form.action.Action.SERVER_INVALID;
            success = false;
        }
        form.afterAction(this, success);
    }

    , onFailure: function (response, opt) {
        var win = this.form.errorWin || new Ext.window.Window({title:'错误',buttonAlign:'center',modal:true, maxWidth: 500, maxHeight: 300, autoScroll: true, buttons: [{ text: '确定', handler: function (btn) { btn.up('window').hide(); } }] });
        this.form.errorWin = win;
        win.update('<div>' + response.responseText + '</div>');
        win.show();
        this.callParent(arguments);
    }

    /**
    * @private
    * 提交返回时
    */
    , callback: function (opt, success, response) {
    }


})